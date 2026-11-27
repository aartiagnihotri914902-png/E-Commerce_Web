import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    const adminEmail = 'admin@vandor.local';
    await prisma.user.upsert({
        where: { email: adminEmail },
        update: {},
        create: {
            email: adminEmail,
            name: 'Vandor Admin',
            passwordHash: await bcrypt.hash('ChangeMe123!', 12),
            role: 'ADMIN',
        },
    });

    const categories = [
        ['Electronics', 'electronics'],
        ['Fashion', 'fashion'],
        ['Home', 'home'],
        ['Footwear', 'footwear'],
        ['Accessories', 'accessories'],
        ['Furniture', 'furniture'],
        ['Beauty', 'beauty'],
    ] as const;

    for (const [name, slug] of categories) {
        await prisma.category.upsert({ where: { slug }, update: { name }, create: { name, slug } });
    }

    const brands = ['Vela', 'Northstar', 'Sonic', 'Forma', 'Stride', 'Aperture', 'Maison'] as const;
    for (const name of brands) {
        const slug = name.toLowerCase();
        await prisma.brand.upsert({ where: { slug }, update: { name }, create: { name, slug } });
    }

    console.log('Database seed complete');
}

main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(async () => prisma.$disconnect());
