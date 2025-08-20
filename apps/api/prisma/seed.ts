import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load environment variables from the root .env file
dotenv.config({ path: path.join(__dirname, '../../../.env') });

const prisma = new PrismaClient();

const counties = [
  "Alachua","Baker","Bay","Bradford","Brevard","Broward","Calhoun","Charlotte","Citrus","Clay",
  "Collier","Columbia","DeSoto","Dixie","Duval","Escambia","Flagler","Franklin","Gadsden","Gilchrist",
  "Glades","Gulf","Hamilton","Hardee","Hendry","Hernando","Highlands","Hillsborough","Holmes","Indian River",
  "Jackson","Jefferson","Lafayette","Lake","Lee","Leon","Levy","Liberty","Madison","Manatee",
  "Marion","Martin","Miami-Dade","Monroe","Nassau","Okaloosa","Okeechobee","Orange","Osceola","Palm Beach",
  "Pasco","Pinellas","Polk","Putnam","Santa Rosa","Sarasota","Seminole","St. Johns","St. Lucie","Sumter",
  "Suwannee","Taylor","Union","Volusia","Wakulla","Walton","Washington"
];

const permitTypes = [
  { id: 1, code: 'BUILDING', label: 'Building' },
  { id: 2, code: 'ELECTRICAL', label: 'Electrical' },
  { id: 3, code: 'PLUMBING', label: 'Plumbing' },
  { id: 4, code: 'MECHANICAL', label: 'Mechanical' },
  { id: 5, code: 'ROOFING', label: 'Roofing' },
  { id: 6, code: 'MOBILE_HOME', label: 'Mobile Home' },
  { id: 7, code: 'MODULAR_HOME', label: 'Modular Home' }
];

async function main() {
  console.log('🌱 Starting database seed...');
  
  try {
    // Create admin user
    console.log('👤 Creating admin user...');
    const hash = await bcrypt.hash('admin123!', 10);
    await prisma.user.upsert({
      where: { email: 'admin@local' },
      update: {},
      create: { email: 'admin@local', displayName: 'Admin', role: 'ADMIN', passwordHash: hash }
    });
    console.log('✅ Admin user created/updated');

    // Create counties
    console.log('🏛️ Creating counties...');
    for (let i = 0; i < counties.length; i++) {
      await prisma.county.upsert({ 
        where: { id: i+1 }, 
        update: { name: counties[i] }, 
        create: { id: i+1, name: counties[i] }
      });
    }
    console.log(`✅ ${counties.length} counties created/updated`);

    // Create permit types
    console.log('📋 Creating permit types...');
    for (const pt of permitTypes) {
      await prisma.permitType.upsert({
        where: { code: pt.code }, 
        update: { label: pt.label }, 
        create: pt
      });
    }
    console.log(`✅ ${permitTypes.length} permit types created/updated`);

    // Sample SFR checklists (Duval + Miami-Dade variants)
    console.log('📝 Creating sample checklists...');
    async function seedChecklist(countyName: string, code: string, items: string[]) {
      const county = await prisma.county.findFirst({ where: { name: countyName }});
      const type = await prisma.permitType.findFirst({ where: { code }});
      if (!county || !type) {
        console.log(`⚠️ Skipping checklist for ${countyName} - ${code} (county or type not found)`);
        return;
      }
      
      // Use upsert to handle duplicate runs gracefully
      const tpl = await prisma.checklistTemplate.upsert({
        where: { 
          countyId_permitTypeId_title: {
            countyId: county.id,
            permitTypeId: type.id,
            title: 'Single Family Residence — Core Submittal'
          }
        },
        update: {},
        create: { 
          countyId: county.id, 
          permitTypeId: type.id, 
          title: 'Single Family Residence — Core Submittal', 
          order: 0 
        }
      });
      
      // Clear existing items and recreate them
      await prisma.checklistItem.deleteMany({ where: { templateId: tpl.id } });
      await prisma.checklistItem.createMany({ 
        data: items.map((label, i) => ({ 
          templateId: tpl.id, 
          label, 
          order: i, 
          required: true 
        })) 
      });
      
      console.log(`✅ Checklist created for ${countyName} - ${code} with ${items.length} items`);
    }
    
    await seedChecklist('Duval', 'MOBILE_HOME', [
      'Application form','Site plan with utility connections','Tie-down/anchoring details','HUD label & data plate photos','Elevation cert (if flood zone)'
    ]);
    await seedChecklist('Miami-Dade', 'MODULAR_HOME', [
      'Application form','State approved modular plans','Site plan & foundation details','Wind design compliance (ASCE 7-16)','Notice of Commencement'
    ]);

    console.log('🎉 Seed complete!');
    console.log('📧 Admin credentials: admin@local / admin123!');
    console.log(`🏛️ Counties: ${counties.length} created`);
    console.log(`📋 Permit types: ${permitTypes.length} created`);
    console.log('📝 Sample checklists: 2 created');
    
  } catch (error) {
    console.error('❌ Seed failed:', error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error('❌ Seed script failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
