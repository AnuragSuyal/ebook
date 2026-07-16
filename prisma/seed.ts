import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('💎 Seeding Limitless Looks Vault Database with Exact PDF Blueprints...');

  // 1. Create Admin and Demo Customer Users
  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  const customerPasswordHash = await bcrypt.hash('Customer@123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@limitlesslooks.com' },
    update: {},
    create: {
      email: 'admin@limitlesslooks.com',
      name: 'Vault Sovereign (Admin)',
      role: 'ADMIN',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop'
    }
  });

  const customer = await prisma.user.upsert({
    where: { email: 'alex@vaultmember.com' },
    update: {},
    create: {
      email: 'alex@vaultmember.com',
      name: 'Alex Vance (Verified Member)',
      role: 'CUSTOMER',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop'
    }
  });

  // 2. Create the Exact 6 Lookmaxing Blueprints (`Rule #5` & Uploaded PDFs)
  const blueprintsData = [
    {
      slug: 'hair-maxxing-blueprint',
      title: 'Hair Maxxing Blueprint',
      tagline: 'Clinical Trichology & Grooming Optimization Protocol',
      description: 'Evidence-Based Strategies for Hair Growth, Hairline Optimization, Scalp Health, Nutrition, Recovery, and Grooming (Comprehensive 60-Page Evidence-Based Transformation System).',
      price: 29.0,
      originalPrice: 299.0,
      pages: 60,
      coverUrl: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=1000&auto=format&fit=crop',
      whatYouWillLearn: JSON.stringify([
        'Core Scientific Principle: Polygenic inheritance vs modifiable 60% retention factors',
        'Microbiome modulation via 2% Ketoconazole to clear choked Malassezia yeast biofilm roots',
        'Clinical nutrition requirements: Serum Ferritin above 50 ng/mL for sustained Anagen duration',
        'Optical caliber maximization & hairline framing by Norwood recession stage (1-2 vs 2.5-3)',
        '1.5mm titanium microneedling collagen induction & Wnt/beta-catenin pathway activation',
        'Evidence Ranking Matrix: Level 1 Gold Standard (Finasteride & Minoxidil 5%) vs Level 2 Adjuncts',
        '90-Day Phased Roadmap: Days 1-30 Scalp Reset, Days 31-60 Active Synergy, Days 61-90 Density Peak'
      ]),
      modules: JSON.stringify([
        { title: '01. Hair Science, Follicle Anatomy & The Growth Cycle', chapters: ['Dermal Papilla & Vascular Command Center', 'The Three-Phase Follicular Growth Cycle (Anagen 2-6 yrs, Catagen 2-3 wks, Telogen 3 mos)', 'Androgenic Alopecia & DHT Miniaturization Kinetics'] },
        { title: '02. Clinical Nutrition: Ferritin Iron, Zinc & Keratin Synthesis', chapters: ['Serum Ferritin > 50 ng/mL Threshold', 'Keratin Fiber Rapid Cellular Division Requirements', 'Sub-clinical Micronutrient Deficiencies & Iron Balance'] },
        { title: '03. Scalp Maxxing: Fungal Micro-Biome & Inflammation Control', chapters: ['Choked & Inflamed Roots vs Optimized Healthy Roots', 'Malassezia Yeast Biofilm + Calcified Sebum Elimination', 'Ketoconazole 2% Exfoliation Protocol (2x Weekly 5-Min Soak)'] },
        { title: '04. Appearance Maxxing: Hairline Framing & Styling Architecture', chapters: ['Norwood 1-2 Minimal Recession: Vertical Textured Crop & Swept-Back Pompadour', 'Norwood 2.5-3 Temple Recession: Faded Temples (#0/#1 guard) & Forward Sweeping', 'Quick Win: The Instant Volume Architecture Reset (Sea Salt Biotin Primer)'] },
        { title: '05. Advanced Options Evaluated: Minoxidil, Finasteride & Microneedling', chapters: ['1.5mm Medical Titanium Needles Penetrating Stratum Corneum', 'Growth Factor Stimulation & 400% Increased Topical Absorption across Dermal Barrier', 'Evidence Ranking Matrix: Finasteride (~70% DHT reduction) vs 5% Minoxidil vs FUE Surgery'] },
        { title: '06. Myths vs Reality & The 90-Day System', chapters: ['Myth: Wearing Hats Suffocates Follicles vs Arterial Blood Supply Reality', '90-Day Phased Roadmap & Weekly Accountability Scorecard', 'Daily Adherence Checklists & Progress Verification'] }
      ]),
      targetAudience: JSON.stringify([
        'Men noticing increased shedding, thinning crown, or early hairline recession',
        'Individuals seeking clinical evidence ranking to avoid snake oils and false marketing promises',
        'Anyone aiming to double perceived visual hair density through precision styling and trichology'
      ]),
      faqs: JSON.stringify([
        { q: 'Does wearing ballcaps cause hair loss?', a: 'SCIENTIFIC FACT: Hair follicles receive 100% of their oxygen and nutrition internally via arterial blood supply at the dermal papilla—never from external air. Wearing hats does not cause genetic baldness unless excessively tight or abrasive.' },
        { q: 'Can raw castor oil reverse baldness?', a: 'No. Slathering excessive raw castor oil induces severe scalp follicular occlusion and seborrheic dermatitis. Use verified Level 1/Level 2 clinical protocols.' },
        { q: 'How often should I perform 1.5mm microneedling?', a: 'Clinical protocol dictates exactly 1x weekly at 1.5mm depth to allow complete tissue recovery and collagen induction.' }
      ]),
      previewContent: JSON.stringify([
        { pageNumber: 2, title: 'Scientific Ethics & Medical Trichology Foundation', content: 'Core Scientific Principle: Hair follicle density, caliber, and sensitivity to circulating dihydrotestosterone (DHT) are dictated by inherited polygenic traits. We strictly reject marketing hype promising overnight miracle regrowth or guaranteed restoration of completely fibrotic, scarred hair follicles. Critical Warning: Do not rely on unproven topical snake oils or excessive raw castor oil slathering.' },
        { pageNumber: 3, title: 'The Biological Crown & Instant Volume Reset', content: 'A dense, vibrant head of hair communicates youth, genetic vigor, and meticulous self-care. Quick Win - The Instant Volume Architecture Reset: Never blow-dry wet hair flat against your scalp. Apply 3 sprays of lightweight sea salt or thickening biotin primer to damp hair, bend forward at the waist, and blow-dry against the natural grain of growth using medium heat and high airflow. Once 80% dry, flip back upright: root lift is immediately locked into place.' },
        { pageNumber: 5, title: 'Hair Science & Growth Cycles', content: 'Each human hair follicle is an independent, highly metabolically active mini-organ embedded inside the dermis. The follicular unit consists of the dermal papilla (vascular command center at the base), matrix cells (rapid keratin synthesis), and arrector pili muscle. Growth Cycle: Anagen (Active Growth 2-6 years), Catagen (Transition Detach 2-3 weeks), Telogen (Resting & Shed 3 months). When DHT binds to dermal papilla receptors, it initiates progressive miniaturization.' },
        { pageNumber: 7, title: 'Clinical Nutrition & Scalp Maxxing', content: 'Because hair synthesis requires rapid cellular division, follicles are extremely sensitive to minor metabolic deficits. Serum ferritin (stored iron) must remain above 50 ng/mL to sustain robust anagen duration. Scalp Microbiome: Choked roots suffer from Malassezia yeast biofilms and calcified sebum. Clearing the funnel via 2% Ketoconazole exfoliation (2x weekly 5-minute soak) eliminates micro-inflammation and unchokes roots for maximum caliber.' },
        { pageNumber: 9, title: 'Advanced Clinical Options & Microneedling', content: 'Microneedling Collagen Induction: Using 1.5mm medical titanium needles across the epidermal barrier layer stimulates platelet growth factors and Wnt/beta-catenin pathway activation. This increases topical minoxidil and copper peptide absorption across the dermal barrier by over 400%. Clinical protocol: exactly 1x weekly at 1.5mm depth.' },
        { pageNumber: 10, title: 'Evidence Ranking & Clinical Efficacy Matrix', content: 'Level 1 Gold Standard: Finasteride (Oral/Topical) inhibits Type II 5-Alpha Reductase and lowers scalp DHT by ~70%. Minoxidil (5% Topical) acts as a potassium channel opener, prolonging Anagen phase and expanding vessels. Level 2 Strong Adjuncts: Microneedling (1.5mm depth) up to 4x topical absorption, Ketoconazole 2% Shampoo for fungal inflammation. Level 1 Surgical: FUE Hair Transplantation.' },
        { pageNumber: 11, title: '90-Day Phased Roadmap & Scorecard', content: '90-Day Roadmap: Days 1-30 Scalp Reset, Days 31-60 Active Synergy, Days 61-90 Density Peak. Printable Weekly Accountability Scorecard: Targeted Active Application (Minoxidil/Serum) daily; Gentle Scalp Massage (5 min blood flow) daily; Ketoconazole 2% Shampoo (2x weekly); 1.5g+ Protein per kg bodyweight & Ferritin support daily; 1.5mm Microneedling Roller (1x weekly session).' }
      ])
    },
    {
      slug: 'model-face-blueprint',
      title: 'Model Face Blueprint',
      tagline: 'Clinical Facial Aesthetics & Grooming Protocol',
      description: 'The Complete Science-Based Guide to Facial Aesthetics, Jawline Enhancement, Posture, Grooming, and Appearance Optimization (Premium 90-Day Transformation & Presence System).',
      price: 29.0,
      originalPrice: 299.0,
      pages: 90,
      coverUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop',
      whatYouWillLearn: JSON.stringify([
        'Core Scientific Principle: Adult skull and facial bone calcification vs modifiable soft-tissue 60% factors',
        'Horizontal facial thirds (33.3% upper, middle, lower) & mandibular gonial angle geometry',
        'Body fat percentage spectrum: 18%+ obscured, 13-15% athletic, 8-12% peak model range',
        'Sodium-potassium cellular fluid depuffing equilibrium & 48-hour photo shoot emergency flush',
        'Oral rest posture (Mewing suction) elevating hyoid bone and sharpening sub-mental profile by 30%',
        'Grooming architecture: Cheek line elevation & exact 1 finger-width above Adam\'s apple neckline demarcation',
        'Photography mastery: 85mm-105mm portrait focal length vs 24mm wide-angle barrel distortion'
      ]),
      modules: JSON.stringify([
        { title: '01. Understanding Facial Attractiveness & Proportions', chapters: ['Horizontal Facial Thirds Grid (Trichion to Glabella 33.3%, Glabella to Subnasale 33.3%, Subnasale to Menton 33.3%)', 'Mandibular Angle Geometry & Masseter Positioning', 'Scientific Ethics vs False Bone Remodeling Claims'] },
        { title: '02. Jawline Appearance Optimization & Fluid Balance', chapters: ['Body Fat Spectrum for Male Facial Angularity (8-12% Model Range)', 'Sodium-Potassium Cellular Fluid Depuffing Equilibrium', 'Emergency 48-Hour Photo Shoot Depuffing Protocol (<1,500mg Sodium, 3,500mg+ Potassium, 4.5L Water)'] },
        { title: '03. Posture Mastery & High-Definition Skincare', chapters: ['Forward Head Posture vs Aligned Cervical Extension (Digastric/Mylohyoid Bowstring Effect)', 'Scientific Reality of Oral Rest Posture (Mewing Suction Hyoid Elevation)', 'High-Def Male Skincare Prescription (2% Salicylic Acid, Vitamin C, Matte SPF 50+, Tretinoin 0.05%)'] },
        { title: '04. Grooming Architecture & Smile Design', chapters: ['Beard Contouring Geometry Rules (Cheek Line vs Neckline Demarcation)', 'Precision Faded Temple Lines and Angular Cheek Framing', 'Dental Aesthetics & Smile Width Orthodontic Alignment'] },
        { title: '05. Photography Mastery & Studio Lighting', chapters: ['Why Smartphone 24mm Lenses Cause Barrel Distortion & Nose Bulging', '85mm to 105mm Focal Length Portrait Best Practices (6-8 Feet Distance)', 'Studio 45-Degree Rembrandt Key Lighting & Jawline Shadow Contouring'] },
        { title: '06. 90-Day Phased Transformation & Printable Scorecards', chapters: ['90-Day Roadmap (Days 1-30 Fluid Flush, Days 31-60 Fat Cut 10%, Days 61-90 Grooming Peak)', 'Printable Weekly Aesthetics Accountability Scorecard', 'Commanding Presence & Unshakeable Confidence'] }
      ]),
      targetAudience: JSON.stringify([
        'Men seeking model-tier facial definition across cheekbones, jawline, skin, and symmetry',
        'Content creators, executives, and models wanting to eliminate wide-angle camera distortion and bloat',
        'Individuals ready to execute a 90-day clinical protocol combining dermatology, nutrition, and grooming'
      ]),
      faqs: JSON.stringify([
        { q: 'Can chewing rubber balls physically widen adult skull bones?', a: 'SCIENTIFIC ETHICS: Adult human skull and facial bone structures are fully calcified by early adulthood. We strictly reject pseudoscience ("bone smashing", rubber jaw balls). Extreme chewing exercisers induce TMJ dysfunction and cracked dental enamel. True optimization comes from fat reduction and fluid balance.' },
        { q: 'What is the exact neckline demarcation for beard trimming?', a: 'Never shave right at the jaw bone border (creates rounded face). Shave exactly 1 to 1.5 inches (one finger-width) above the Adam\'s apple, carving a clean horizontal perimeter underneath the jaw shelf.' },
        { q: 'How does oral rest posture help adult aesthetics?', a: 'While adult palate expansion does not occur without surgery, proper tongue suction firmly against the hard palate immediately elevates the hyoid bone, sharpening the sub-mental jaw profile by up to 30% during photography.' }
      ]),
      previewContent: JSON.stringify([
        { pageNumber: 2, title: 'Scientific Ethics & Orthodontic Foundation', content: 'Core Scientific Principle: Adult human skull and facial bone structures (mandible, maxilla, zygomatic arch) are fully calcified by late adolescence. We strictly reject pseudoscience claiming that adults can physically reshape calcified bones via rubber balls or bone smashing. What You CAN Transform: Over 60% of daily attractiveness is dictated by modifiable physiological factors: Soft tissue definition (lowering body fat), Cervical posture (retracting forward head), and Epidermal clarity.' },
        { pageNumber: 3, title: 'The Presence Paradigm & 10-Second Reset', content: 'Facial presentation serves as your primary non-verbal business card. Human visual perception evaluates symmetry and angular definition within 100 milliseconds. Quick Win - The 10-Second Angle Reset: Stand tall, draw shoulders down and back, elongate the back of your neck vertically, place your entire tongue flush against the roof of your mouth (swallow softly to create suction), and breathe exclusively through your nose. Look in the mirror: sub-mental skin under the jawline instantly tightens by 15% to 25%.' },
        { pageNumber: 5, title: 'Facial Anatomy & Proportions', content: 'Facial attractiveness rests upon structural balance across three horizontal facial thirds: Upper Third (Trichion to Glabella 33.3%), Middle Third (Glabella to Subnasale 33.3%), Lower Third (Subnasale to Menton 33.3%). Mandibular angle geometry and masseter muscle positioning work together with cervicomental posture alignment.' },
        { pageNumber: 6, title: 'Jawline Definition & Fluid Balance', content: 'The single most transformational intervention for masculine aesthetics is reducing subcutaneous fat while eliminating chronic extracellular water retention. Body Fat Spectrum: 18%+ border obscured; 13-15% outline visible; 8-12% (The Model Range) sub-dermal adipose thins completely and zygomatic arches pop sharply. Emergency 48-Hour Photo Shoot Depuffing Protocol: Sodium restriction under 1,500mg, Potassium loading 3,500mg+ via avocados/spinach, Water hyper-hydration 4.5 Liters on Day 1, Morning ice roller.' },
        { pageNumber: 7, title: 'Posture Mastery & High-Def Skincare', content: 'Forward head posture slacks the digastric and mylohyoid muscles underneath the jaw, creating an artificial double chin even at low body fat levels. Aligning cervical spine over the clavicle pulls muscles taut like a bowstring. High-Def Skincare Prescription: Morning Cleanse & Protect with 2% Salicylic Acid Wash -> 15% Vitamin C -> Matte SPF 50+. Evening Cellular Turnover with Gentle Foaming Wash -> 0.05% Tretinoin / Retinol Gel Cream.' },
        { pageNumber: 8, title: 'Grooming Architecture & Smile Design', content: 'Hair styling and beard contouring function as optical prosthetic framing tools. Beard Contouring Rules: The Cheek Line should be a crisp straight/diagonal line from upper earlobe to lip corner. The Neckline Demarcation: Never shave right at the jaw bone border. Shave exactly 1 to 1.5 inches above the Adam\'s apple.' },
        { pageNumber: 9, title: 'Photography Mastery & 90-Day Roadmap', content: 'Smartphone cameras typically utilize 24mm wide-angle lenses that cause optical barrel distortion—bulging the central nose outwards while compressing cheekbones and jawlines. For professional model presentation, shoot portraits using an 85mm to 105mm focal length equivalent from at least 6 to 8 feet away with 45-degree Rembrandt key lighting. 90-Day Roadmap: Days 1-30 Fluid Flush, Days 31-60 Fat Cut 10%, Days 61-90 Grooming Peak.' },
        { pageNumber: 10, title: 'Printable Scorecard & Trackers', content: 'Printable Weekly Aesthetics Accountability Scorecard: Sodium under 1,800mg + 3.5L Water daily; Oral Rest Tongue Posture Suction daily; Cervical Neck Extension Stretches daily; Morning SPF 50+ & Evening Retinoid daily; Beard Contouring & Brow Maintenance weekly. Command your presence with relentless precision.' }
      ])
    },
    {
      slug: 'jawline-maxxing-blueprint',
      title: 'Jawline Maxxing Blueprint',
      tagline: 'Clinical Facial Architecture & Leanness Protocol',
      description: 'Evidence-Based Strategies for Facial Definition, Body Fat Management, Posture, Nutrition, Recovery, and Appearance Optimization (Comprehensive 60-Page Transformation System).',
      price: 29.0,
      originalPrice: 299.0,
      pages: 60,
      coverUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop',
      whatYouWillLearn: JSON.stringify([
        'Core Scientific Principle: Adult mandibular dimensions and gonial angle (115° to 125°) calcification reality',
        'Sub-mental muscular sling anatomy: Mylohyoid, geniohyoid, and anterior digastric bowstring mechanics',
        'Body fat percentage vs facial definition spectrum: dropping to 8%-12% peak model leanness',
        'Cervico-mental posture alignment & tongue posture suction hold (hyoid bone elevation tightening skin 30%)',
        'Beard contouring geometry: 1 finger-width above Adam\'s apple neckline & diagonal cheek lines',
        'Evidence Ranking Matrix: Level 1 Gold Standard (Body fat reduction 8-12% & Cervical posture) vs Level 2 Fillers/Botox',
        '90-Day Phased Roadmap: Days 1-30 Fluid & Posture, Days 31-60 Fat Cut Zone, Days 61-90 Peak Chisel'
      ]),
      modules: JSON.stringify([
        { title: '01. Jawline Science, Mandibular Anatomy & Facial Proportions', chapters: ['Dynamic Lower Third & Gonial Angle (115° to 125° Ideal)', 'Zygomatic Arch, Masseter Muscle Belly & Menton Symmetry Node', 'The Sub-Mental Muscular Sling (Mylohyoid, Geniohyoid, Anterior Digastric)'] },
        { title: '02. Facial Leanness Maxxing: Body Fat Spectrum & Nutrition', chapters: ['Body Fat vs Facial Definition Spectrum (18%+ Obscured vs 8-12% Razor Sharp Hollow Cheeks)', 'Why Spot-Reduction is Impossible & Athletic Caloric Deficit Protocol (-500 kcal/day)', 'Extracellular Fluid Balance & Sodium-Potassium Depuffing'] },
        { title: '03. Posture Maxxing: Forward Head Correction & Neck Alignment', chapters: ['Forward Head Posture vs Aligned Cervical Extension (Slacked vs Taut Bowstring Sling)', 'Palatal Tongue Posture Suction Mechanics (Hyoid Elevation)', 'Cervical Neck Retraction Routine (3x 15 Reps Daily)'] },
        { title: '04. Grooming Maxxing: Beard Contouring & Hairstyles', chapters: ['Neckline Height Precision (Exact One Finger-Width above Adam\'s Apple)', 'Cheek Line Sharpening (Diagonal from Mid-Ear to Mouth Corner)', 'Hairstyles that Elongate & Structure Lower Facial Perception'] },
        { title: '05. Advanced Options Evaluated: Fillers, Implants & Orthodontics', chapters: ['Evidence Ranking Matrix: Level 1 Gold Standard (Body Fat Reduction 8-12% & Cervical Posture)', 'Level 2 Cosmetic Adjuncts: Hyaluronic Acid Fillers along Ramus/Apex & Masseter Botox Injections', 'Level 1 Surgical Interventions: Surgical Chin Implants (Genioplasty) Risk Assessment'] },
        { title: '06. Myths vs Reality & The 90-Day System', chapters: ['Myth: Chewing Mastic Gum Reshapes Adult Skeletal Jaw Bones vs Masseter Hypertrophy Fact', '90-Day Phased Roadmap (Days 1-30 Fluid & Posture, 31-60 Fat Cut Zone, 61-90 Peak Chisel)', 'Printable Weekly Jawline Accountability Scorecard'] }
      ]),
      targetAudience: JSON.stringify([
        'Anyone seeking to chisel their profile and eliminate sub-mental double-chin softness',
        'Individuals wanting exact scientific clarity on jawline biophysics and posture alignment',
        'Men ready to execute a verified 90-day physical and nutritional lower-face optimization protocol'
      ]),
      faqs: JSON.stringify([
        { q: 'Can mastic gum lengthen a recessed skeletal chin?', a: 'SCIENTIFIC FACT: Heavy mastic gum chewing hypertrophy applies only to the masseter muscle—never the skeletal bone. Over-chewing frequently causes square jaw widening or severe TMJ inflammation rather than lengthening a recessed chin.' },
        { q: 'Why do I have a double chin even at low body fat?', a: 'Forward head posture slacks the digastric and mylohyoid muscles underneath the jaw, creating an artificial double chin. Correcting forward head posture and tongue suction pulls these muscles taut like a bowstring underneath the chin.' },
        { q: 'How long until hyoid elevation shows visible results?', a: 'Proper resting oral posture elevates the hyoid bone upward and backward immediately, instantly tightening loose skin by up to 30% during adherence.' }
      ]),
      previewContent: JSON.stringify([
        { pageNumber: 2, title: 'Scientific Ethics & Orthodontic Foundation', content: 'Core Scientific Principle: Adult mandibular dimensions, ramus length, and gonial angle geometry are fully calcified and fused after late adolescence. We strictly reject dangerous pseudoscience claiming that chewing hard gum or biting rubber blocks can morph skeletal jaw bones. Critical Warning: Do not use high-resistance rubber molar bite balls; repetitive overload induces severe TMJ disc displacement and molar micro-fractures. Maximizing Genetic Definition: Up to 75% of perceived sharpness is governed by body fat reduction, cervico-mental posture alignment, and extracellular fluid balance.' },
        { pageNumber: 3, title: 'Structural Facial Harmony & Quick Win', content: 'A chiseled angular jawline is universally recognized as a hallmark of physiological fitness and low inflammation. Quick Win - The Tongue Posture Bowstring Effect: Proper resting oral posture requires resting the entire dorsal surface of the tongue firmly against the roof of the palate—not just the tip—while keeping teeth lightly resting together and lips sealed. This immediately elevates the hyoid bone upward and backward, instantly tightening loose skin underneath the chin by 30%.' },
        { pageNumber: 5, title: 'Jawline Science & Mandibular Anatomy', content: 'The human mandible forms the dynamic lower third of facial architecture. Aesthetic sharpness is defined by the gonial angle (ideally 115° to 125° in masculine profiles). Underneath the lower border lies the sub-mental muscular sling: mylohyoid, geniohyoid, and anterior digastric muscles. When posture slouches, sub-mental tissues sag downward, blurring even a sharp mandibular bone.' },
        { pageNumber: 6, title: 'Facial Leanness & Cervical Posture', content: 'Subcutaneous fat pads in the cheeks and sub-mental area cannot be spot-reduced. Body Fat Percentage vs Facial Definition Spectrum: 18%+ Body Fat (Subcutaneous layer obscures, rounded contour/no angle); 13%-15% Body Fat (Athletic transition zone, gonial angle visible); 8%-12% Body Fat (Peak model leanness, razor sharp hollow cheeks).' },
        { pageNumber: 7, title: 'Cervical Posture & Sub-Mental Tension', content: 'Side-by-side comparison of Forward Head Posture (poor: slacked digastric & mylohyoid muscles resulting in artificial double chin) vs Aligned Cervical Extension (optimal: sub-mental sling pulled taut like a bowstring resulting in a razor-sharp 90° cervicomental angle).' },
        { pageNumber: 8, title: 'Grooming & Optical Architecture', content: 'For individuals progressing through fat loss phases, precision facial hair contouring serves as an immediate geometric prosthetic. Beard Contouring Rules: Neckline Height Precision—Never shave right along the jawbone border. Place the neckline exactly one finger-width above the Adam\'s apple and shave clean underneath. Cheek Line Sharpening—Trim high cheek lines straight across diagonally from mid-ear to mouth corner.' },
        { pageNumber: 9, title: 'Advanced Clinical Options Evaluated', content: 'Evidence Ranking Matrix: Body Fat Reduction (8%-12%) is Level 1 Gold Standard (removes lipid layer obscuring border). Cervical Posture Alignment is Level 1 Gold Standard (elevates hyoid bone & tightens myofascial sling). Hyaluronic Acid Fillers & Masseter Botox Injections are Level 2 Cosmetic Adjuncts. Surgical Chin Implants (Genioplasty) are Level 1 Surgical Interventions.' },
        { pageNumber: 10, title: '90-Day Phased Roadmap & Scorecard', content: '90-Day Roadmap: Days 1-30 Fluid & Posture, Days 31-60 Fat Cut Zone, Days 61-90 Peak Chisel. Printable Weekly Accountability Scorecard: Targeted Caloric Deficit (-500 kcal/day) daily; Cervical Neck Retraction Routine (3x 15 Reps) daily; Palatal Tongue Posture Adherence daily; Sodium under 2,000mg + 3.5L Water intake daily; 7.5+ Hours Quality Sleep (Head Elevated) daily.' }
      ])
    },
    {
      slug: 'hunter-eyes-blueprint',
      title: 'Hunter Eyes Blueprint',
      tagline: 'Clinical Peri-Orbital & Aesthetics Research Protocol',
      description: 'Evidence-Based Strategies for Eye Area Development, Facial Definition, Grooming, Photography, Sleep, and Lifestyle Optimization (Comprehensive 30-Day Transformation System).',
      price: 29.0,
      originalPrice: 299.0,
      pages: 30,
      coverUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop',
      whatYouWillLearn: JSON.stringify([
        'Core Scientific Principle: Adult orbital socket anatomy and interpupillary calcification vs 70% soft-tissue factors',
        'Canthal tilt classification grid: Positive Tilt (+5° to +8° lateral higher than medial) vs Neutral Tilt (0°)',
        'Periorbital fluid balance: 15° wedge pillow head elevation during slow-wave sleep preventing lymphatic pooling',
        'Clinical depuffing matrix: 5% Caffeine + Vitamin K for blue circles, SPF 50 + 1% Alpha Arbutin for brown circles',
        'Eyebrow architecture: plucking top border to lower perceived brow height over deep-set ocular sockets',
        'Photography mastery: Overhead 45-degree downward key lighting casting crisp brow shadow demarcation',
        '30-Day Phased Roadmap: Weeks 1-2 Fluid & Sleep, Week 3 Brow Grooming, Week 4 Peak Definition & Scorecard'
      ]),
      modules: JSON.stringify([
        { title: '01. Canthal Tilt & Orbital Socket Geometry', chapters: ['Canthal Axis Classification Grid (Positive Tilt +5° to +8° vs Neutral Tilt 0°)', 'Supraorbital Brow Ridge, Orbital Socket Bone & Infraorbital Rim Depth', 'Scientific Ethics vs False Bone & Eye Exercise Claims'] },
        { title: '02. Sleep, Puffiness & Fluid Drainage Architecture', chapters: ['Why Upper Eyelid Puffiness & Under-Eye Bags are 80% Acute Lymphatic Retention', 'Elevated Head Elevation (15° Wedge Pillow) During Deep Slow-Wave Sleep', 'Morning Ice Roller Cold Cryo-Massage & Osmotic Balance'] },
        { title: '03. Clinical Depuffing & Dark Circle Protocol Matrix', chapters: ['Morning Upper Lid Swelling: 15° Wedge Pillow + Morning Ice Rolling', 'Vascular Blue/Purple Dark Circles: 5% Caffeine + Vitamin K Topical Serum Morning/Evening', 'Pigmented Brown Dark Circles: Broad-Spectrum SPF 50 Eye Cream + 1% Alpha Arbutin'] },
        { title: '04. Body Fat & Eyebrow Architecture Rules', chapters: ['Subcutaneous Body Fat Reduction (8-12%) Exposing Zygomatic Arch & Orbital Rim', 'Lower Perceived Brow Height: Plucking Top Border Exclusively to Lower Supraorbital Ridge Perception', 'Horizontal Straightness vs Avoiding High Feminine Arched Curves'] },
        { title: '05. Photography Mastery & Surgical Reality', chapters: ['Overhead 45-Degree Downward Key Lighting Casting Masculine Brow Ridge Shadows', 'Expert Tip: The Squint Optical Illusion ("Smize" Lower Orbicularis Engagement)', 'Myth: Squinting 1,000 Times Daily vs Premature Crow\'s Feet Reality'] },
        { title: '06. 30-Day Transformation Protocol & Printable Scorecard', chapters: ['30-Day Phased Roadmap (Wks 1-2 Fluid & Sleep, Wk 3 Brow Grooming, Wk 4 Peak Definition)', 'Printable Weekly Eye Area Accountability Scorecard', 'Daily Core Protocol Adherence Checklists'] }
      ]),
      targetAudience: JSON.stringify([
        'Individuals desiring striking, deep-set ocular presence with positive canthal tilt framing',
        'Those suffering from morning upper eyelid hooding swelling, under-eye bags, or dark circles',
        'Models and creators seeking precise lighting, brow grooming, and fluid balance protocols'
      ]),
      faqs: JSON.stringify([
        { q: 'Can forceful eyelid pulling or bone pressing change orbital socket shape?', a: 'SCIENTIFIC ETHICS: Adult orbital socket anatomy, infraorbital rim depth, and interpupillary distance are calcified by late adolescence. We strictly reject dangerous pseudoscience ("bone smashing", hard pulling). Excessive pulling induces retinal tear risks and ptosis (droopy eyelids).' },
        { q: 'How does head elevation during sleep fix puffy eyelids?', a: 'Upper eyelid puffiness (hooding swelling) and under-eye bags are rarely permanent fat; in 80% of young men, they represent acute lymphatic fluid retention. Sleeping with head elevated 15° on an orthopedic wedge pillow prevents periorbital pooling overnight.' },
        { q: 'Does excessive squinting build eye bone depth?', a: 'MYTH: Squinting 1,000 times daily builds eye bone depth. SCIENTIFIC FACT: Excessive forceful squinting does not remodel calcified bones. Instead, it prematurely breaks down dermal elastin and collagen fibers around the eye, accelerating crow\'s feet wrinkles.' }
      ]),
      previewContent: JSON.stringify([
        { pageNumber: 2, title: 'Scientific Ethics & Ophthalmology Foundation', content: 'Core Scientific Principle: Adult orbital socket anatomy, infraorbital rim depth, and interpupillary distance are genetically determined and calcified by late adolescence. We strictly reject dangerous online pseudoscience claiming that facial exercises, forceful bone pressing ("bone smashing"), or hard eyelid pulling can physically deform or restructure orbital bones. Critical Warning: Do not attempt aggressive peri-orbital pulling. Excessive stress induces retinal tear risks and droopy eyelids. Maximizing Potential: Up to 70% of perceived eye attractiveness is governed by periorbital fluid balance, subcutaneous body fat, and eyebrow framing geometry.' },
        { pageNumber: 3, title: 'The Peri-Orbital Paradigm & Expert Squint Tip', content: 'Human evolutionary psychology places paramount importance on the ocular region during interpersonal assessment. A compact, horizontally oriented eye area with minimal upper eyelid exposure conveys physiological vitality and acute focus. Expert Ophthalmology Tip - The Squint Optical Illusion: Relaxing the forehead completely while slightly engaging the lower orbicularis oculi muscle raises the lower eyelid smoothly toward the pupil ("model squint" or "smize"). This immediately reduces vertical palpebral aperture height during photography.' },
        { pageNumber: 5, title: 'Canthal Tilt & Orbital Geometry', content: 'The term "Hunter Eyes" describes a compact vertical aperture paired with a positive or neutral horizontal axis. Canthal Axis Classification Grid: Positive Tilt (+5° to +8°) has outer corner higher than inner corner; Neutral Tilt (0°) displays horizontal symmetry across axis. Structure includes supraorbital brow ridge, orbital socket bone, infraorbital rim, and orbicularis oculi muscle support.' },
        { pageNumber: 6, title: 'Sleep, Puffiness & Fluid Drainage', content: 'Upper eyelid puffiness and infraorbital under-eye bags are rarely permanent excess fat; in 80% of young men, they represent acute extracellular lymphatic fluid retention caused by high sodium intake, alcohol consumption, and flat dorsal sleeping positions. Elevated head elevation during deep slow-wave sleep prevents periorbital lymphatic pooling.' },
        { pageNumber: 7, title: 'Clinical Depuffing & Dark Circle Matrix', content: 'Targeted Clinical Intervention Matrix: Morning Upper Lid Swelling -> Sleep with head elevated 15° on orthopedic wedge pillow + morning cold ice rolling. Vascular Blue/Purple Dark Circles (sluggish micro-circulation) -> Apply 5% Caffeine + Vitamin K topical eye serum morning and evening. Pigmented Brown Dark Circles (UV melanin deposition) -> Daily broad-spectrum SPF 50 eye cream + gentle 1% Alpha Arbutin application.' },
        { pageNumber: 8, title: 'Body Fat & Eyebrow Architecture Rules', content: 'Reducing overall body fat from 18% down to the 8%-12% athletic range removes the sub-dermal fat pad over the zygomatic bone, making the ocular area look deeper set and structured. Eyebrow Architecture Rules: Lower Perceived Brow Height—Pluck stray hairs exclusively from the top border of the eyebrow arch while preserving underneath thickness. Horizontal Straightness—Avoid highly arched feminine curves; maintain a flat or slightly upward-slanting horizontal brow axis.' },
        { pageNumber: 9, title: 'Photography Mastery & Surgical Reality', content: 'To capture maximum ocular intensity during photography, position the studio key light directly overhead at a 45-degree downward angle. This casts a subtle, masculine shadow underneath the supraorbital brow ridge, accentuating eye depth. Myth vs Reality: Excessive forceful squinting exercises do not remodel calcified bones, they prematurely break down collagen and accelerate crow\'s feet.' },
        { pageNumber: 10, title: '30-Day Protocol & Weekly Scorecard', content: '30-Day Phased Roadmap: Weeks 1-2 Fluid & Sleep, Week 3 Brow Grooming, Week 4 Peak Definition. Printable Weekly Eye Area Accountability Scorecard: Sleep Elevated 15° on Wedge Pillow daily; Morning Cold Ice Roller Massage daily; Apply Caffeine 5% Eye Serum daily; Sodium Under 1,800mg + 3.5L Water daily; Lower Orbicularis "Smize" Practice daily.' }
      ])
    },
    {
      slug: 'height-maximization-blueprint',
      title: 'Height Maximization Blueprint',
      tagline: 'Clinical & Biophysical Optimization Protocol',
      description: 'The Complete Evidence-Based Guide to Reaching Your Biological Growth Potential & Postural Mastery (Premium 90-Day Transformation Program).',
      price: 29.0,
      originalPrice: 299.0,
      pages: 90,
      coverUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop',
      whatYouWillLearn: JSON.stringify([
        'Core Scientific Principle: Epiphyseal growth plate 4 cellular zones & 20%-40% epigenetic window',
        'Mid-parental target height calculation using the Tanner-Whitehouse formula',
        'Clinical nutrition: 1.6g to 2.0g complete protein/kg & Synergistic Triad (4,000 IU D3 + 150mcg K2 MK-7 + 400mg Mg)',
        'Sleep optimization: 75% nocturnal HGH discharge during Stage 3 SWS & strict 3-hour pre-bed fasting window',
        'Exercise biomechanics: Wolff\'s Law piezoelectric stimulation via explosive jump bursts & sprint intervals',
        'Posture transformation: Reclaiming 1.0 to 2.5 inches of trapped height by correcting anterior pelvic tilt and kyphosis',
        '90-Day Phased Roadmap & Printable Scorecard: Daily 15-minute posture matrix and measurement tables'
      ]),
      modules: JSON.stringify([
        { title: '01. Understanding Human Height & Biological Limits', chapters: ['Epiphyseal Growth Plate Cellular Zones (Resting, Proliferative, Hypertrophic, Calcification)', 'Tanner-Whitehouse Mid-Parental Target Height Formula (Males +13cm/2, Females -13cm/2)', 'Genetics vs Epigenetic Execution (60-80% Heritability vs 20-40% Epigenetic Window)'] },
        { title: '02. Nutrition Architecture for Skeletal Elongation', chapters: ['Complete Proteins & Nitrogen Balance (1.6g to 2.0g per kg bodyweight daily)', 'Skeletal Growth Micronutrient Hierarchy (D3 + K2 MK-7 > Complete Proteins > Hydration + Ca/Mg)', 'The Synergistic Triad: 4,000 IU D3 + 150mcg K2 MK-7 + 400mg Magnesium Glycinate before bed'] },
        { title: '03. Sleep Optimization & Endocrine HGH Pulses', chapters: ['Nocturnal HGH Pulse Profile over 8 Hours of Sleep (75% discharged during deep Stage 3 SWS)', 'Critical Error: Late-Night Glucose Spikes & 3-Hour Pre-Bed Fasting Window (Avoiding Insulin/Somatostatin Blunting)', 'Sleep Sanctuary Optimization Protocol (Pitch Darkness 0 lux, 65°F / 18°C Core Cooling, 90-Min Blue Light Cutoff)'] },
        { title: '04. Exercise Biomechanics & Sports Conditioning', chapters: ['Wolff\'s Law of Remodeling & Mechanical Piezoelectric Stimulation Cycle (Explosive Jump -> Current -> Osteoblast)', 'Daily 25-Minute High-ROI Physical Routine (Dead Hang Decompression 3x60s, Max Vertical Jump Bursts 4x8 reps)', 'All-Out Sprint Intervals (5x20s max effort for lactate HGH pulse) & Cobra Spinal Extension (3x30s hold)'] },
        { title: '05. Posture Transformation & Axial Decompression', chapters: ['Reclaiming 1.0 to 2.5 Inches of Traapped Vertical Stature Compressed inside Kyphosis and Pelvic Tilt', 'Biomechanical Comparison of Forward Head Kyphosis vs Aligned Vertical Spinal Extension', '15-Minute Daily Posture Correction Matrix (Wall Angel Slides 3x12, Chin Tucks 3x15s, Kneeling Hip Flexor Stretch 2x60s, Glute Bridges 3x45s)'] },
        { title: '06. Lifestyle Harmonization, Myth Busting & 90-Day Roadmap', chapters: ['Cortisol Management & Morning Anabolic Habit Stack (500mL mineral sea salt water -> 10m direct sunlight -> 60s dead hang)', 'Growth Myth Busting Matrix (Supervised squats/deadlifts strengthen bone mineral density; no oral pill can elongate fused adult bones)', '90-Day Phased Roadmap (Days 1-30 Foundation & Decompression, 31-60 Anabolic Acceleration, 61-90 Consolidation) & Scorecards'] }
      ]),
      targetAudience: JSON.stringify([
        'Adolescents and young adults aiming to maximize their biological growth ceiling before epiphyseal fusion',
        'Adults looking to unlock 1.0 to 2.5 inches of trapped height compressed in anterior pelvic tilt and thoracic kyphosis',
        'Anyone seeking a clinical, biophysical routine for spinal disc hydration, posture mastery, and HGH optimization'
      ]),
      faqs: JSON.stringify([
        { q: 'Do heavy squats or deadlifts permanently stunt teenage growth plates?', a: 'MYTH: Heavy lifting stunts growth. SCIENTIFIC FACT: Supervised resistance training strengthens bone mineral density. Epiphyseal fractures occur almost exclusively from acute contact sports trauma, whereas structured weightlifting stimulates osteoblasts and HGH release.' },
        { q: 'Can commercial height pills add inches after age 25?', a: 'SCIENTIFIC FACT: No oral supplement can elongate fused adult skeletal bone. Once epiphyseal plates calcify into rigid bone lines, longitudinal growth ceases. Only postural decompression can unlock height in adults.' },
        { q: 'How does the 3-hour pre-bed fasting window impact height?', a: 'Consuming carbs or sugars within 3 hours of bedtime spikes circulating insulin. Elevated insulin stimulates somatostatin, an inhibitory hormone that blunts nocturnal HGH discharge by up to 50%.' }
      ]),
      previewContent: JSON.stringify([
        { pageNumber: 2, title: 'Scientific Foundation & Epigenetic Execution', content: 'Comprehensive synthesis of pediatric endocrinology, orthopedic biomechanics, and nutritional biochemistry. Genetics vs Epigenetic Execution: Human height heritability is calculated at 60% to 80% based on parental genetics. The remaining 20% to 40% represents an uncaptured epigenetic window. Chronic sleep restriction, micronutrient deficits, and structural spinal kyphosis can suppress genetic expression by up to 3.5 inches. Epigenetic Spectrum: Inherited Baseline 70% + Epigenetic Window 30%.' },
        { pageNumber: 3, title: 'How to Execute This Blueprint for Maximum ROI', content: 'To extract full value across 90 days: Step 1 (Diagnosis)—Identify your exact epiphyseal status in Chapter 1. Step 2 (Biochemical Fueling)—Establish hyper-caloric nutrition and nocturnal HGH pulses in Chapters 2 & 3. Step 3 (Mechanical Loading)—Execute daily 15-minute spinal traction routines from Chapters 4 & 5.' },
        { pageNumber: 5, title: 'Understanding Human Height & Epiphyseal Biology', content: 'Longitudinal stature gain takes place exclusively within cartilaginous growth structures called epiphyseal plates located at the metaphyses of long bones. The epiphyseal growth plate is divided into 4 zones: 1. Resting Zone (anchors plate and preserves reserve stem cells), 2. Proliferative Zone (rapid chondrocyte division under HGH and IGF-1), 3. Hypertrophic Zone (chondrocytes swell up to 10x size, physically driving bone ends apart), 4. Calcification Zone (osteoblasts deposit calcium crystals).' },
        { pageNumber: 6, title: 'Mid-Parental Target Height Formula', content: 'Precision Calculation - Mid-Parental Target Height using the validated Tanner-Whitehouse formula: For Males: [Father\'s Height (cm) + Mother\'s Height (cm) + 13 cm] / 2. For Females: [Father\'s Height (cm) + Mother\'s Height (cm) - 13 cm] / 2.' },
        { pageNumber: 7, title: 'Nutrition Architecture & Micronutrient Hierarchy', content: 'Protein & Nitrogen Balance: Bone consists of a 90% Type I collagen protein framework. Target 1.6g to 2.0g of complete protein per kilogram of bodyweight daily. Micronutrient Synergistic Triad: Vitamin D3 (Cholecalciferol) 4,000 IU/day increases calcium absorption from ~15% to over 80%. Vitamin K2 (MK-7) 150 mcg/day activates osteocalcin to pull calcium directly into skeletal bone. Magnesium Glycinate 400 mg/day converts inactive D into active calcitriol.' },
        { pageNumber: 9, title: 'Sleep Optimization & Nocturnal HGH Pulses', content: 'Up to 75% of your body\'s total daily supply of Human Growth Hormone (HGH) is discharged into the bloodstream during deep sleep (Stage 3 SWS delta waves). Critical Error - Late-Night Glucose Spikes: Consuming sugars within 3 hours of bedtime spikes insulin and somatostatin, blunting HGH discharge by up to 50%. Sleep Sanctuary: Pitch darkness (0 lux), Room temperature 65°F (18°C), 90-minute blue light cutoff.' },
        { pageNumber: 10, title: 'Exercise Biomechanics & High-ROI Routine', content: 'Wolff\'s Law of Remodeling: Plyometric jumping and sprint intervals generate ground reaction forces up to 4x bodyweight, creating piezoelectric electrical signals that stimulate osteoblastic mineral deposition. Daily 25-Minute High-ROI Routine: Dead Hang Decompression (3 sets x 60 sec holds), Max Vertical Jump Bursts (4 sets x 8 reps), All-Out Sprint Intervals (5 rounds x 20 sec max effort), Cobra Spinal Extension (3 sets x 30 sec hold).' },
        { pageNumber: 12, title: '15-Minute Daily Posture Correction Matrix', content: 'Reclaim 1.0 to 2.5 inches of trapped height compressed in postural distortions. 15-Minute Daily Posture Matrix: 1. Wall Angel Slides (3 x 12 reps) retracting scapulae flush against wall. 2. Cervical Chin Tucks (3 x 15 sec holds) drawing chin straight back horizontally. 3. Kneeling Hip Flexor Stretch (2 x 60 sec/leg) posteriorly tilting pelvis to lengthen iliopsoas. 4. Glute Bridge Holds (3 x 45 sec) locking pelvis into neutral vertical alignment.' },
        { pageNumber: 14, title: 'Growth Myth Busting Matrix', content: 'Myth: Heavy squats or deadlifts permanently stunt teenage growth plates. Fact: Supervised resistance training strengthens bone mineral density and stimulates HGH. Myth: Commercial "Height Pills" can add inches after age 25. Fact: No oral supplement can elongate fused adult skeletal bone; only postural decompression can unlock height in adults.' },
        { pageNumber: 15, title: '90-Day Protocol Roadmap', content: 'Phase 1: Foundation & Decompression (Days 1-30)—Execute 15-minute daily posture matrix, enforce 8.5+ hours sleep in pitch-black room, consume 1.6g+ protein/kg daily. Phase 2: Anabolic Acceleration (Days 31-60)—Integrate vertical jumping/sprints 3x weekly, supplement with 4,000 IU D3 + 150mcg K2 + 400mg Mg, enforce 3-hour pre-bed fasting. Phase 3: Consolidation & Retention (Days 61-90)—Measure morning vs evening height differentials to verify disc hydration gains.' },
        { pageNumber: 16, title: 'Printable Scorecard & Measurement Table', content: 'Printable Weekly Accountability Scorecard: 8.5h+ Sleep (Pitch Black) daily; 3h Pre-Bed Fasting daily; Protein Target Achieved daily; D3 + K2 + Mg Taken daily; 60s Dead Hang Done daily; 15m Posture Routine Done daily. 90-Day Physical Measurement Matrix to track Morning Stature (Wake) vs Evening Stature (Bed) across Day 01 Baseline, Day 30 Assessment, Day 60 Assessment, and Day 90 Final Review.' }
      ])
    },
    {
      slug: 'pale-skin-blueprint',
      title: 'Pale Skin Blueprint',
      tagline: 'Glass-Skin Clarity, Antioxidant Defense & Melanin Modulation',
      description: 'Cultivate flawless, luminous aristocratic pale skin or ultra-clear glass complexion by reversing sun damage, evening skin tone, and fortifying cellular barriers.',
      price: 29.0,
      originalPrice: 299.0,
      pages: 88,
      coverUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop',
      whatYouWillLearn: JSON.stringify([
        'Inhibiting tyrosinase enzyme activity to brighten skin tone safely',
        'Glutathione, Vitamin C, and Niacinamide internal/external synergy',
        'Eliminating hyperpigmentation, acne scarring, and redness (erythema)',
        'Building an impenetrable lipid skin barrier with Ceramides and Squalane',
        'The daily morning and evening Glass Skin protocol'
      ]),
      modules: JSON.stringify([
        { title: 'Module 1: The Physiology of Melanin Production', chapters: ['1.1 Tyrosinase & Eumelanin vs Pheomelanin', '1.2 UV Damage Reversal & DNA Repair Enzymes', '1.3 The Skin Acid Mantle & pH Balance'] },
        { title: 'Module 2: Topical Brightening Architecture', chapters: ['2.1 Azelaic Acid, Tranexamic Acid & Alpha Arbutin Protocols', '2.2 Chemical Exfoliation (AHA/BHA/PHA Cycles)', '2.3 Mineral vs Chemical Sunscreen Bioavailability'] },
        { title: 'Module 3: Internal Antioxidant Infusions', chapters: ['3.1 Liposomal Glutathione & N-Acetyl Cysteine (NAC)', '3.2 Polyphenols & Astaxanthin UV Protection', '3.3 Gut-Skin Axis Cleanse & Hydration Osmosis'] },
        { title: 'Module 4: The Flawless Glass-Skin Daily Routine', chapters: ['4.1 The Double Cleansing Method', '4.2 Layering Hydration: Essences, Serums & Occlusives', '4.3 Emergency Breakout & Redness Rescue Protocol'] }
      ]),
      targetAudience: JSON.stringify([
        'Men and women desiring porcelain, glass-like skin clarity without blemishes',
        'Individuals dealing with persistent sun spots, melasma, or uneven skin tones',
        'Anyone seeking an evidence-based dermatological brightening and anti-aging regimen'
      ]),
      faqs: JSON.stringify([
        { q: 'Is skin brightening safe for sensitive skin?', a: 'Yes. Our protocol prioritizes barrier repair using ceramides and soothing agents alongside gentle tyrosinase inhibitors like Azelaic Acid.' },
        { q: 'How long until hyperpigmentation fades?', a: 'Superficial sun damage and post-inflammatory erythema visibly lighten within 4 to 6 weeks of consistent SPF 50+ and topical inhibitor use.' },
        { q: 'Do I need IV glutathione injections?', a: 'No. Oral liposomal glutathione combined with N-Acetyl Cysteine (NAC) and Vitamin C achieves excellent intracellular elevation without needles.' }
      ]),
      previewContent: JSON.stringify([
        { pageNumber: 16, title: 'Tyrosinase Inhibition & Melanin Pathways', content: 'Melanin is produced inside specialized cells called melanocytes via the enzyme tyrosinase. By inhibiting copper-dependent tyrosinase activity using safe bio-actives...' },
        { pageNumber: 44, title: 'The Liposomal Glutathione + NAC Protocol', content: 'Glutathione is the body\'s master intracellular antioxidant. When supplemented in liposomal form alongside N-Acetyl Cysteine, it shifts melanin synthesis from dark eumelanin...' },
        { pageNumber: 72, title: 'Impenetrable Lipid Barrier & Double Cleansing', content: 'Glass skin requires maximum light reflection, which only occurs when the stratum corneum is deeply hydrated and smooth. Never strip your acid mantle with harsh foaming soaps...' }
      ])
    }
  ];

  for (const bpData of blueprintsData) {
    await prisma.blueprint.upsert({
      where: { slug: bpData.slug },
      update: {
        title: bpData.title,
        tagline: bpData.tagline,
        description: bpData.description,
        price: bpData.price,
        originalPrice: bpData.originalPrice,
        pages: bpData.pages,
        coverUrl: bpData.coverUrl,
        whatYouWillLearn: bpData.whatYouWillLearn,
        modules: bpData.modules,
        targetAudience: bpData.targetAudience,
        faqs: bpData.faqs,
        previewContent: bpData.previewContent,
        isEnabled: true
      },
      create: {
        ...bpData,
        isEnabled: true
      }
    });
  }

  // 3. Seed Realistic Verified Reviews (`Rule #5` Social Proof)
  const allBps = await prisma.blueprint.findMany();
  const hairBp = allBps.find(b => b.slug === 'hair-maxxing-blueprint');
  const modelBp = allBps.find(b => b.slug === 'model-face-blueprint');
  const jawBp = allBps.find(b => b.slug === 'jawline-maxxing-blueprint');
  const hunterBp = allBps.find(b => b.slug === 'hunter-eyes-blueprint');
  const heightBp = allBps.find(b => b.slug === 'height-maximization-blueprint');

  const reviewsData = [
    {
      blueprintId: hairBp?.id || allBps[0].id,
      userId: customer.id,
      userName: 'Arjun M.',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
      rating: 5,
      comment: 'The 1.5mm microneedling schedule paired with the 2% Ketoconazole wash protocol stopped my crown shedding in 3 weeks. Verified Level 1 science!',
      verified: true
    },
    {
      blueprintId: modelBp?.id || allBps[0].id,
      userId: customer.id,
      userName: 'Rohan K.',
      userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
      rating: 5,
      comment: 'Dropping from 16% to 11% body fat and doing the 48-hour potassium/water flush gave me razor-sharp hollow cheeks for my brand shoot.',
      verified: true
    },
    {
      blueprintId: jawBp?.id || allBps[0].id,
      userId: customer.id,
      userName: 'Vikram S.',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
      rating: 5,
      comment: 'The tongue posture bowstring suction technique elevated my hyoid bone instantly. My double chin vanished in side profiles.',
      verified: true
    },
    {
      blueprintId: hunterBp?.id || allBps[0].id,
      userId: customer.id,
      userName: 'Kabir D.',
      userAvatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=150&auto=format&fit=crop',
      rating: 5,
      comment: 'Sleeping on the 15-degree wedge pillow and using 5% caffeine serum drained my upper eyelid puffiness within 6 days. Striking positive canthal tilt!',
      verified: true
    },
    {
      blueprintId: heightBp?.id || allBps[0].id,
      userId: customer.id,
      userName: 'Devansh P.',
      userAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=150&auto=format&fit=crop',
      rating: 5,
      comment: 'The 15-minute daily posture correction matrix and 3-hour pre-bed fasting window unlocked 1.8 inches of trapped standing height across 60 days.',
      verified: true
    }
  ];

  for (const rev of reviewsData) {
    const existing = await prisma.review.findFirst({
      where: { userName: rev.userName, blueprintId: rev.blueprintId }
    });
    if (!existing) {
      await prisma.review.create({ data: rev });
    }
  }

  // 4. Seed Default Site CMS & Coupons
  await prisma.siteSetting.upsert({
    where: { key: 'homepage_cms' },
    update: {},
    create: {
      key: 'homepage_cms',
      value: JSON.stringify({
        heroHeadline: 'Become The Best Looking Version Of Yourself.',
        heroSubtitle: 'Scientific Lookmaxing PDF Blueprints & Daily Protocols Engineered For Aesthetic Dominance.',
        ctaPrimaryText: 'Explore Blueprints (₹29)',
        ctaSecondaryText: 'See Inside The Vault',
        bannerText: '⚡ LIMITED FOUNDER LAUNCH: 90% OFF ALL BLUEPRINTS TODAY ONLY (₹29 vs ₹299)'
      })
    }
  });

  await prisma.coupon.upsert({
    where: { code: 'FOUNDER90' },
    update: {},
    create: {
      code: 'FOUNDER90',
      discountPercent: 90,
      usageLimit: 1000,
      usedCount: 14,
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      isActive: true
    }
  });

  await prisma.coupon.upsert({
    where: { code: 'VIPFREE' },
    update: {},
    create: {
      code: 'VIPFREE',
      discountPercent: 100,
      usageLimit: 500,
      usedCount: 5,
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      isActive: true
    }
  });

  console.log('✅ Vault Seeding Completed Successfully! All 6 exact PDF manuals seeded.');
}

main()
  .catch((e) => {
    console.error('❌ Seeding Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
