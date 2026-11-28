import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando seed do DigitalHub...');

  // 1. Usuário Administrador Inicial
  const adminEmail = 'admin@digitalhub.local';
  const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });

  let adminUser = existingAdmin;
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash('Admin@123456', 10);
    adminUser = await prisma.user.create({
      data: {
        name: 'Administrador DigitalHub',
        email: adminEmail,
        passwordHash,
        role: Role.ADMIN,
      },
    });
    console.log(`Usuário administrador criado: ${adminUser.email}`);
  }

  // 2. Usuário Cliente Inicial para Testes
  const customerEmail = 'cliente@digitalhub.local';
  const existingCustomer = await prisma.user.findUnique({ where: { email: customerEmail } });

  if (!existingCustomer) {
    const passwordHash = await bcrypt.hash('Cliente@123456', 10);
    await prisma.user.create({
      data: {
        name: 'Cliente Teste',
        email: customerEmail,
        passwordHash,
        role: Role.CUSTOMER,
      },
    });
    console.log(`Usuário cliente de demonstração criado: ${customerEmail}`);
  }

  // 3. Categorias Demonstrativas
  const categoriesData = [
    { name: 'E-books', slug: 'ebooks', description: 'Livros digitais sobre tecnologia, negócios e design.' },
    { name: 'Cursos Online', slug: 'cursos-online', description: 'Treinamentos e videoaulas com conteúdo prático.' },
    { name: 'Templates', slug: 'templates', description: 'Modelos prontos para produtividade, design e código.' },
    { name: 'Recursos Digitais', slug: 'recursos-digitais', description: 'Kits de UI, fontes, ícones e assets profissionais.' },
  ];

  const categoriesMap = new Map<string, string>();
  for (const cat of categoriesData) {
    const category = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    categoriesMap.set(cat.slug, category.id);
  }
  console.log(`${categoriesMap.size} categorias garantidas no banco.`);

  // 4. Produtos Digitais Demonstrativos
  const productsData = [
    {
      name: 'Clean Architecture na Prática (E-book)',
      slug: 'clean-architecture-na-pratica',
      description: 'Guia completo de arquitetura de software para aplicações modernas e escaláveis em Node.js e TypeScript.',
      price: 4990, // R$ 49,90
      imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80',
      fileKey: 'sample-ebook-clean-architecture.pdf',
      categorySlug: 'ebooks',
    },
    {
      name: 'Next.js 16 & React 19 Mastery (Curso)',
      slug: 'nextjs-16-mastery',
      description: 'Aprenda App Router, Server Actions, otimização de performance e deploy de aplicações completas.',
      price: 19700, // R$ 197,00
      imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
      fileKey: 'sample-curso-nextjs-16.zip',
      categorySlug: 'cursos-online',
    },
    {
      name: 'Design System SaaS UI Kit (Figma & React)',
      slug: 'design-system-saas-ui-kit',
      description: 'Mais de 200 componentes acessíveis, responsivos e customizáveis com Tailwind CSS e shadcn/ui.',
      price: 8900, // R$ 89,00
      imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&auto=format&fit=crop&q=80',
      fileKey: 'sample-saas-ui-kit.fig',
      categorySlug: 'templates',
    },
    {
      name: 'Pack com 1.000 Ícones Vetoriais SVG',
      slug: 'pack-1000-icones-vetoriais',
      description: 'Coleção premium de ícones minimalistas em SVG e PNG otimizados para web e mobile.',
      price: 2990, // R$ 29,90
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
      fileKey: 'sample-icons-pack.zip',
      categorySlug: 'recursos-digitais',
    },
  ];

  for (const prod of productsData) {
    const categoryId = categoriesMap.get(prod.categorySlug);
    if (!categoryId) continue;

    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: {},
      create: {
        name: prod.name,
        slug: prod.slug,
        description: prod.description,
        price: prod.price,
        imageUrl: prod.imageUrl,
        fileKey: prod.fileKey,
        categoryId,
        isActive: true,
      },
    });
  }
  console.log(`${productsData.length} produtos demonstrativos garantidos no banco.`);
  console.log('Seed concluído com sucesso!');
}

main()
  .catch((e) => {
    console.error('Erro ao executar seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
