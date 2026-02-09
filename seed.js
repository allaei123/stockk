const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const tickers = [
        { ticker: 'AAPL', companyName: 'Apple Inc.', exchange: 'NASDAQ', sector: 'Technology', region: 'USA' },
        { ticker: 'MSFT', companyName: 'Microsoft Corporation', exchange: 'NASDAQ', sector: 'Technology', region: 'USA' },
        { ticker: 'TSLA', companyName: 'Tesla, Inc.', exchange: 'NASDAQ', sector: 'Consumer Cyclical', region: 'USA' },
        { ticker: 'GOOGL', companyName: 'Alphabet Inc.', exchange: 'NASDAQ', sector: 'Communication Services', region: 'USA' },
        { ticker: 'AMZN', companyName: 'Amazon.com, Inc.', exchange: 'NASDAQ', sector: 'Consumer Cyclical', region: 'USA' },
    ];

    for (const t of tickers) {
        await prisma.ticker.upsert({
            where: { ticker: t.ticker },
            update: t,
            create: t,
        });
    }
    console.log('Seeded 5 tickers.');
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
