const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const tickers = await prisma.ticker.findMany();
    console.log('Tickers in DB:', tickers.length);
    console.log(JSON.stringify(tickers, null, 2));
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
