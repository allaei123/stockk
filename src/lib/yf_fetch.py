import yfinance as yf
import sys
import json
from datetime import datetime, timezone

def fetch_stock_data(ticker, period="1mo"):
    try:
        stock = yf.Ticker(ticker)
        info = {}
        try:
            info = stock.get_info() or {}
        except Exception:
            info = stock.info or {}

        fast = {}
        try:
            fast = stock.fast_info or {}
        except Exception:
            fast = {}

        def first(*vals):
            for v in vals:
                if v is not None:
                    return v
            return None
        
        # Select key data points to return
        data = {
            "symbol": first(info.get("symbol"), fast.get("symbol")),
            "companyName": first(info.get("longName"), info.get("shortName")),
            "price": first(info.get("currentPrice"), info.get("regularMarketPrice"), fast.get("last_price")),
            "changePercent": first(info.get("regularMarketChangePercent"), fast.get("last_change_percent")),
            "marketCap": first(info.get("marketCap"), fast.get("market_cap")),
            "trailingPE": first(info.get("trailingPE"), info.get("trailingPE")),
            "forwardPE": first(info.get("forwardPE"), info.get("forwardPE")),
            "dividendYield": first(info.get("dividendYield"), info.get("trailingAnnualDividendYield")),
            "targetPrice": info.get("targetMeanPrice"),
            "recommendation": info.get("recommendationKey"),
            "description": info.get("longBusinessSummary"),
            "ceo": (info.get("companyOfficers") or info.get("officers") or [{}])[0].get("name") if (info.get("companyOfficers") or info.get("officers")) else None,
            "sector": info.get("sector"),
            "industry": info.get("industry"),
            "country": info.get("country"),
            "website": info.get("website"),
            "logoUrl": info.get("logo_url"),
            "currency": first(info.get("currency"), fast.get("currency")),
            "fullTimeEmployees": info.get("fullTimeEmployees"),
            "profitMargins": info.get("profitMargins"),
            "revenueGrowth": info.get("revenueGrowth"),
            "ebitdaMargins": info.get("ebitdaMargins"),
            "enterpriseValue": info.get("enterpriseValue"),
            "priceToBook": info.get("priceToBook"),
            "fiftyTwoWeekHigh": first(info.get("fiftyTwoWeekHigh"), fast.get("year_high")),
            "fiftyTwoWeekLow": first(info.get("fiftyTwoWeekLow"), fast.get("year_low")),
            "currentRatio": info.get("currentRatio"),
            "quickRatio": info.get("quickRatio"),
            "debtToEquity": info.get("debtToEquity"),
            "returnOnEquity": info.get("returnOnEquity"),
            "returnOnAssets": info.get("returnOnAssets"),
            "grossMargins": info.get("grossMargins"),
            "operatingMargins": info.get("operatingMargins"),
            "targetHigh": info.get("targetHighPrice"),
            "targetMedian": info.get("targetMeanPrice"),
            "targetLow": info.get("targetLowPrice"),
            "recommendationMean": info.get("recommendationMean"),
            "recommendationKey": info.get("recommendationKey"),
            "analystCount": info.get("numberOfAnalystOpinions"),
        }
        
        # Get history for charts with OHLC data
        # Mapping frontend periods to yfinance periods
        period_map = {
            "1d": "1d",
            "1w": "5d",
            "1m": "1mo",
            "1y": "1y",
            "all": "max"
        }
        yf_period = period_map.get(period, "1mo")
        interval = "15m" if yf_period == "1d" else "1h" if yf_period == "5d" else "1d"
        
        history = stock.history(period=yf_period, interval=interval)
        data["history"] = [
            {
                "date": str(date),
                "open": float(row["Open"]) if row["Open"] == row["Open"] else None,
                "high": float(row["High"]) if row["High"] == row["High"] else None,
                "low": float(row["Low"]) if row["Low"] == row["Low"] else None,
                "close": float(row["Close"]) if row["Close"] == row["Close"] else None,
                "volume": int(row["Volume"]) if row["Volume"] == row["Volume"] else 0
            }
            for date, row in history.iterrows()
        ]

        # Company news
        try:
            raw_news = stock.news or []
            if not raw_news:
                try:
                    raw_news = stock.get_news() or []
                except Exception:
                    raw_news = []

            parsed_news = []
            seen = set()

            def get_nested(obj, *path):
                cur = obj
                for key in path:
                    if not isinstance(cur, dict):
                        return None
                    cur = cur.get(key)
                    if cur is None:
                        return None
                return cur

            def parse_date(value):
                if value is None:
                    return None
                try:
                    if isinstance(value, (int, float)):
                        ts = float(value)
                        if ts > 1e12:
                            ts = ts / 1000.0
                        return datetime.fromtimestamp(ts, tz=timezone.utc).isoformat()
                    if isinstance(value, str):
                        # Handles formats like "2025-01-01T10:00:00Z"
                        return datetime.fromisoformat(value.replace("Z", "+00:00")).isoformat()
                except Exception:
                    return None
                return None

            for item in raw_news[:20]:
                content = item.get("content") if isinstance(item, dict) else {}
                title = (
                    (item.get("title") if isinstance(item, dict) else None)
                    or get_nested(content, "title")
                )
                site = (
                    (item.get("publisher") if isinstance(item, dict) else None)
                    or get_nested(content, "provider", "displayName")
                    or get_nested(content, "provider", "name")
                )
                url = (
                    (item.get("link") if isinstance(item, dict) else None)
                    or get_nested(content, "canonicalUrl", "url")
                    or get_nested(content, "clickThroughUrl", "url")
                )

                published_date = parse_date(
                    (item.get("providerPublishTime") if isinstance(item, dict) else None)
                    or get_nested(content, "pubDate")
                    or get_nested(content, "providerPublishTime")
                )

                key = (url or title or "").strip()
                if not key:
                    continue
                if key in seen:
                    continue
                seen.add(key)

                parsed_news.append({
                    "title": title,
                    "site": site,
                    "url": url,
                    "publishedDate": published_date
                })

            data["news"] = parsed_news
        except Exception:
            data["news"] = []

        # Income statement (for bar chart)
        try:
            income = stock.income_stmt
            financials = []
            if income is not None and not income.empty:
                for col in income.columns[:8]:
                    total_revenue = None
                    net_income = None
                    for rev_key in ["Total Revenue", "Revenue"]:
                        if rev_key in income.index:
                            val = income.at[rev_key, col]
                            if val == val:
                                total_revenue = float(val)
                                break
                    for ni_key in ["Net Income", "Net Income Common Stockholders"]:
                        if ni_key in income.index:
                            val = income.at[ni_key, col]
                            if val == val:
                                net_income = float(val)
                                break
                    financials.append({
                        "date": str(col),
                        "revenue": total_revenue or 0,
                        "netIncome": net_income or 0
                    })
            data["financials"] = financials
        except Exception:
            data["financials"] = []

        # Earnings dates
        try:
            ed = stock.get_earnings_dates(limit=8)
            earnings = []
            if ed is not None and not ed.empty:
                for idx, row in ed.iterrows():
                    eps_est = row.get("EPS Estimate")
                    eps_rep = row.get("Reported EPS")
                    earnings.append({
                        "date": str(idx),
                        "epsEstimated": float(eps_est) if eps_est == eps_est else None,
                        "epsActual": float(eps_rep) if eps_rep == eps_rep else None
                    })
            data["earnings"] = earnings
        except Exception:
            data["earnings"] = []
        
        return data
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No ticker provided"}))
        sys.exit(1)
        
    ticker_sym = sys.argv[1]
    period_req = sys.argv[2] if len(sys.argv) > 2 else "1m"
    result = fetch_stock_data(ticker_sym, period_req)
    print(json.dumps(result))
