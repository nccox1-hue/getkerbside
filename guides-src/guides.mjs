// Guide content. Prices are never typed in here: use h.range(id) or h.table([...]) so they come
// from frontend/js/benchmarks.js. Only researched categories can be quoted (the build checks this).
// Style: brief and punchy. Lead with the answer, short paragraphs, bold the key term in each bullet.
// After editing, run: node scripts/build-guides.mjs

export const UPDATED = '24 December 2026';

export const GUIDES = [
  {
    slug: 'check-a-garage-quote',
    title: 'How to check a garage repair quote',
    description: 'What a fair quote should include, the questions to ask, and how to compare it with typical prices.',
    related: ['car-service-cost', 'mot-cost-and-advisories', 'engine-light-and-dpf-cost'],
    body: h => `
<p>A quote is only fair if you can see what's in it. Check these before you say yes.</p>

<h2>1. Get it itemised and in writing</h2>
<ul>
  <li><strong>Parts, labour and VAT</strong>, listed separately. A price "plus VAT" is 20% higher than it looks.</li>
  <li><strong>Sundries.</strong> Consumables such as brake cleaner, screen wash, antifreeze and grease. Often a small fixed charge or a percentage of labour. Ask what it covers.</li>
  <li><strong>Sublet work.</strong> Anything the garage sends out, such as wheel alignment or a specialist DPF clean. It belongs on the quote, not as a surprise on the bill.</li>
  <li><strong>In writing.</strong> Email or text, so you have a record if the bill is different.</li>
</ul>
<p><strong>Quote or estimate?</strong> A quote is a firm price. An estimate is a best guess, so ask the garage to call you before going over it.</p>

<h2>2. No extra work without your permission</h2>
<p>Once you've agreed the job, the garage should ask before doing anything more. You don't normally have to pay for work you didn't agree to. Garages signed up to The Motor Ombudsman's code commit to getting your permission first.</p>

<h2>3. Check the parts</h2>
<ul>
  <li><strong>Genuine.</strong> Manufacturer-branded. Usually the dearest.</li>
  <li><strong>OE (original equipment).</strong> Made by the company that supplies the manufacturer, sold in its own box.</li>
  <li><strong>Matching quality.</strong> Aftermarket parts made to an equivalent standard. Quality varies, so ask for the brand.</li>
</ul>
<p><strong>Your warranty.</strong> Under the UK motor vehicle block exemption rules, you can have the car serviced or repaired by an independent garage without losing the manufacturer's warranty, as long as it follows the manufacturer's schedule and uses parts of matching quality. If a fault is caused by the independent garage's work or parts, the manufacturer can refuse that claim.</p>

<h2>4. Check the labour</h2>
<p>Labour is the hourly rate × the hours charged. Ask for both. Then ask how the hours compare with the manufacturer's standard (flat-rate) time for the job. Most garages price from published standard times, so hours well above them need a reason, such as seized bolts or corrosion.</p>

<h2>5. Compare it with a typical price</h2>
<p>For labour-heavy jobs, Kerbside's ranges are about 20% higher in London and 10% higher in the South East. Parts-led or fixed-fee jobs, such as an MOT or an air con regas, cost much the same everywhere.</p>
<p><strong>Well above the range?</strong> Ask questions. It isn't proof of overcharging: premium cars, genuine parts and hard access all push a fair price up. <strong>Well below?</strong> Check what's been left out.</p>
${h.cta()}

<h2>6. Questions to ask</h2>
<ul>
  <li><strong>Why now?</strong> Is it a safety issue, an MOT failure, or can it wait?</li>
  <li><strong>Can you show me?</strong> The worn part, or a photo of it.</li>
  <li><strong>If this doesn't fix the fault, do I still pay?</strong> Agree it before work starts, especially for diagnosis-led repairs.</li>
  <li><strong>Can I keep the old part?</strong> It's your proof the work was done. Exchange parts, such as reconditioned alternators, may cost more if the old one isn't returned.</li>
  <li><strong>What's the guarantee</strong> on parts and labour?</li>
  <li><strong>Can I get a second opinion?</strong> A good garage won't mind. Ask for the diagnosis in writing so another garage can check it.</li>
</ul>

<h2>7. Know your rights</h2>
<p>Under the Consumer Rights Act 2015, work must be done with reasonable care and skill, and at a reasonable price if none was agreed. If a repair was misdiagnosed or done badly, you can ask the garage to put it right at no extra cost, or for a price reduction if it can't. If you can't resolve it, Citizens Advice can help, and garages signed up to The Motor Ombudsman's code can be taken through its free dispute service.</p>
`,
  },

  {
    slug: 'car-service-cost',
    title: 'How much does a car service cost?',
    description: 'Typical prices for an interim service, a full service and a service with MOT, and what each should include.',
    related: ['mot-cost-and-advisories', 'brake-pads-and-discs-cost', 'check-a-garage-quote'],
    body: h => `
<p>A full service at a UK independent garage typically costs <strong>${h.range('full-service')}</strong>. An interim service costs less, and adding an MOT often costs only a little more.</p>

${h.table(['interim-service', 'full-service', 'service-mot'])}

<h2>Interim, full or major?</h2>
<ul>
  <li><strong>Interim.</strong> Oil, oil filter and basic safety checks. Often every six months or 6,000 miles for high-mileage drivers.</li>
  <li><strong>Full.</strong> An interim plus the air filter (sometimes fuel and cabin filters too) and a fuller inspection. Usually yearly.</li>
  <li><strong>Major.*</strong> A full service plus less frequent items, such as spark plugs, brake fluid or coolant.</li>
</ul>
<p>Garages use these names differently. Compare the checklists, not the names.</p>

<h2>Electric cars</h2>
<p>EVs usually cost less to service over time, mainly because the intervals are longer. There's no engine oil, oil filter, spark plugs, fuel filter or cambelt to replace. Most schedules are simpler, often just an interim and a main service, with longer intervals between them. The cabin filter, brake fluid and coolant still need doing, plus the oil in the reduction gearbox or transmission where the schedule calls for it. Brakes are used less because of regenerative braking, so discs can corrode rather than wear: worth checking at each service. Hybrids have an engine, so they're serviced much like petrol cars. Our ranges are for petrol and diesel cars.</p>

<h2>What pushes the price up</h2>
<ul>
  <li><strong>Premium brands.</strong> BMW, Mercedes-Benz, Jaguar Land Rover and similar usually cost more to service: dearer parts and oils, and higher dealer labour rates.</li>
  <li><strong>Engine size and oil.</strong> Bigger engines take more oil, and some need a specific, dearer oil.</li>
  <li><strong>Main dealers</strong> usually cost more, though some offer fixed-price menus for older cars.</li>
  <li><strong>London and the South East</strong> have higher labour rates.</li>
  <li><strong>Work found on the day.</strong> Worn brakes, tyres or wipers should be quoted separately and only done if you agree.</li>
</ul>

<h2>Do I need a main dealer to keep my warranty?</h2>
<p>No. Any garage can service the car, as long as it follows the manufacturer's schedule and uses parts of matching quality. Keep the invoices as proof.</p>
${h.cta('Check your service quote')}
<p class="footnote">* Major services vary too much between cars to be in our price ranges yet.</p>
`,
  },

  {
    slug: 'mot-cost-and-advisories',
    title: 'MOT cost and what advisories mean',
    description: 'The maximum MOT fee, why some garages charge less, what the results mean, driving to a test, and prices for common MOT failures.',
    related: ['suspension-repair-cost', 'brake-pads-and-discs-cost', 'check-a-garage-quote'],
    body: h => `
<p>The maximum fee for a car MOT is <strong>£54.85</strong>, set by the government.* Many test centres charge less, and a typical MOT costs <strong>${h.range('mot-test')}</strong>.</p>
${h.src('GOV.UK, MOT test fees', 'https://www.gov.uk/getting-an-mot/mot-test-fees')}

<h2>Why are some MOTs so cheap?</h2>
<p>Some garages discount the MOT to win repair work. The test itself is the same at every approved centre. If your car fails:</p>
<ul>
  <li><strong>Ask to see the failed items</strong>, or photos of them.</li>
  <li><strong>Get a second quote.</strong> You don't have to have the repairs done there. Check the retest rules first: a retest is free if you leave the car at the centre and it's retested within 10 working days.*</li>
  <li><strong>Think the result is wrong?</strong> You can appeal to DVSA within 14 working days of the test. Don't have any repairs done until the appeal is finished.*</li>
</ul>
${h.src('GOV.UK, Getting an MOT: retests and appeals', 'https://www.gov.uk/getting-an-mot')}

<h2>When is an MOT due?</h2>
<p>In England, Scotland and Wales, by the third anniversary of registration, then every year. Enter your reg on Kerbside to see the due date and past results.</p>

<h2>What the results mean</h2>
<p>Dangerous and major defects are failures because they affect safety, put other road users at risk or harm the environment.*</p>
<ul>
  <li><strong>Dangerous: fail.</strong> A direct and immediate risk to road safety or the environment. Don't drive it until it's repaired.</li>
  <li><strong>Major: fail.</strong> Repair it straight away.</li>
  <li><strong>Minor: pass.</strong> Repair it as soon as possible.</li>
  <li><strong>Advisory: pass.</strong> Something is wearing. Watch it, or fix it before it gets worse.</li>
</ul>
${h.src('DVSA, MOT inspection manual for cars', 'https://www.gov.uk/guidance/mot-inspection-manual-for-private-passenger-and-light-commercial-vehicles/introduction')}

<h2>Driving to a test or a repair</h2>
<p><strong>No valid MOT?</strong> You can only drive the car to a pre-booked MOT test, or to or from a garage for repairs. <strong>Failed, but the old MOT is still valid?</strong> You can drive it away, unless a dangerous defect was found. Either way the car must be roadworthy. Driving with a dangerous defect risks a fine of up to £2,500, a ban and 3 penalty points.*</p>
${h.src('GOV.UK, Getting an MOT', 'https://www.gov.uk/getting-an-mot')}
<p><strong>Check your insurance first.</strong> The law allows these journeys, but your policy may not. Some insurers don't cover a car without a valid MOT, even on the way to a test. If you're unsure, call your insurer before you drive.*</p>
${h.src('RAC, Driving without an MOT', 'https://www.rac.co.uk/drive/advice/car-maintenance/driving-without-an-mot-whats-the-risk')}

<h2>What an MOT doesn't tell you</h2>
<p>An MOT checks, without dismantling, that the car met the minimum standards on the day of the test. It's a snapshot, not a guarantee. It doesn't cover the engine, clutch or gearbox, and a fault that develops after you drive away isn't the test centre's responsibility. You must keep the car roadworthy at all times.*</p>
${h.src('GOV.UK, Getting an MOT, and DVSA, MOT inspection manual', 'https://www.gov.uk/getting-an-mot')}

<h2>Should I fix advisories?</h2>
<p>An advisory isn't a fail, but it is a warning. Many become next year's fail. Ask how urgent each one is, and price the ones that matter. Kerbside shows your car's past advisories, so you can see what's been flagged before.</p>

<h2>Common MOT failures and typical prices</h2>
<p>Six of the 20 most common MOT failures, most frequent first.*</p>
${h.src('DVSA anonymised MOT data, 2023 tests', 'https://www.data.gov.uk/dataset/c63fca52-ae4c-4b75-bab5-8b4735e1a4c9/anonymised-mot-tests-and-results', 'October 2026')}
${h.table(['front-coil-spring', 'front-pads', 'lower-ball-joint', 'track-rod-end', 'engine-management-light', 'front-pads-discs'])}
${h.cta('Check your MOT repair quote')}
`,
  },

  {
    slug: 'brake-pads-and-discs-cost',
    title: 'How much do brake pads and discs cost to replace?',
    description: 'Typical prices for front and rear brake pads, pads and discs, and a brake fluid change, with the signs they need doing.',
    related: ['mot-cost-and-advisories', 'check-a-garage-quote', 'suspension-repair-cost'],
    body: h => `
<p>Front brake pads at a UK independent garage typically cost <strong>${h.range('front-pads')}</strong>, or <strong>${h.range('front-pads-discs')}</strong> with discs. Pads and discs are always replaced in pairs, so prices are for both sides of one axle.</p>

${h.table(['front-pads', 'front-pads-discs', 'rear-pads', 'brake-fluid-change'])}

<h2>Pads only, or pads and discs?</h2>
<p>Pads wear faster, so expect two or three sets of pads for each set of discs. Discs need replacing when they're below the minimum thickness stamped on them, badly scored or worn unevenly. If a garage recommends discs, ask for the measured thickness against the minimum, or a photo.</p>

<h2>Brakes at the MOT</h2>
<p>The tester looks at pads and discs without dismantling, so only what can be seen, then measures how well the brakes work on a brake tester. A car can fail on either.*</p>
<ul>
  <li><strong>Pads worn to the wear indicator:</strong> major fail.</li>
  <li><strong>Pads below 1.5mm:</strong> dangerous fail. Don't drive it until it's repaired.</li>
  <li><strong>Discs</strong> only fail if they're significantly and obviously worn. Being below the manufacturer's minimum isn't a fail on its own, so an MOT pass doesn't mean your discs are in spec.</li>
  <li><strong>Braking efficiency too low:</strong> major fail. Below half the required level: dangerous fail.</li>
  <li><strong>Uneven braking:</strong> one wheel braking much less than the other on the same axle, or the effort fluctuating as the wheel turns, is a major fail.</li>
</ul>
${h.src('DVSA, MOT inspection manual for cars, section 1: brakes', 'https://www.gov.uk/guidance/mot-inspection-manual-for-private-passenger-and-light-commercial-vehicles/1-brakes')}

<p>A brake test fail isn't always pads or discs. A sticking caliper, contaminated pads or a hydraulic fault can cause it too, so ask what the cause is before agreeing to parts.</p>


<h2>Warning signs</h2>
<ul>
  <li><strong>Squealing or grinding.</strong> Grinding can mean the pad is worn to the metal, which damages the disc.</li>
  <li><strong>A brake warning light</strong> on the dashboard.</li>
  <li><strong>Pulling to one side</strong> under braking.</li>
  <li><strong>Vibration</strong> through the pedal or steering wheel, usually uneven disc wear (often called a warped disc).</li>
  <li><strong>A soft or spongy pedal.</strong> This can mean a fluid or hydraulic fault. Get it checked straight away.</li>
</ul>

<h2>Brake fluid</h2>
<p>Brake fluid absorbs moisture, which reduces braking performance. Many manufacturers specify a change every two years. It's cheap, and often added to a service.</p>

<h2>Why prices vary</h2>
<p>Performance cars, large SUVs and electronic parking brakes cost more. Fronts usually cost more than rears: the parts are bigger and they do most of the braking.</p>
${h.cta('Check your brake quote')}
`,
  },

  {
    slug: 'clutch-replacement-cost',
    title: 'How much does a clutch replacement cost?',
    description: 'The typical price of a clutch replacement, why it varies so much, and the signs your clutch is going.',
    related: ['check-a-garage-quote', 'cambelt-and-water-pump-cost', 'car-service-cost'],
    body: h => `
<p>A clutch replacement on a manual car at a UK independent garage typically costs <strong>${h.range('clutch')}</strong>, without a new flywheel. Most of that is labour, because the gearbox usually has to come out.</p>

${h.table(['clutch', 'clutch-dmf'])}

<h2>Dual-mass flywheel (DMF)</h2>
<p>Most diesels and many petrol cars have a DMF. If it's worn, it's replaced with the clutch, and it's often the biggest single part of the bill. A clutch and DMF together typically cost <strong>${h.range('clutch-dmf')}</strong>, and more on large diesels and SUVs.</p>
<ul>
  <li><strong>Ask</strong> whether your car has one, and whether the quote includes it.</li>
  <li><strong>Ask why</strong> it needs replacing: worn DMFs usually rattle at idle or judder when pulling away.</li>
  <li><strong>Get it priced separately,</strong> so you can see what the clutch costs on its own.</li>
</ul>

<h2>Why prices vary</h2>
<ul>
  <li><strong>The DMF,</strong> if it needs replacing.</li>
  <li><strong>Access.</strong> Four-wheel drive cars and tightly packed engine bays take longer.</li>
  <li><strong>The kit.</strong> A clutch kit is the clutch plate, pressure plate and release bearing. Many cars have a concentric slave cylinder (CSC) instead of a separate release bearing. It isn't always in a standard kit, but it's often replaced at the same time because the gearbox is already out. Check whether your quote includes it.</li>
</ul>

<h2>Signs your clutch is wearing out</h2>
<ul>
  <li><strong>Slipping.</strong> Revs rise but the car doesn't speed up, especially in high gears or uphill.</li>
  <li><strong>High biting point</strong> near the top of the pedal travel.</li>
  <li><strong>Hard gear changes,</strong> or grinding when you select a gear. This can also be a hydraulic fault, such as the clutch master or slave cylinder, so it doesn't always mean a new clutch.</li>
  <li><strong>Noise or judder</strong> when you press or release the pedal.</li>
</ul>

<h2>Automatic cars</h2>
<p>Automatic and dual-clutch gearboxes are priced differently. Our range is for manual cars. Choose "Automatic" in the checker and we'll explain how that affects the result.</p>
${h.cta('Check your clutch quote')}
`,
  },

  {
    slug: 'cambelt-and-water-pump-cost',
    title: 'How much does a cambelt and water pump change cost?',
    description: 'Typical prices for a timing belt and water pump, a water pump alone, and a thermostat, and why the belt matters.',
    related: ['clutch-replacement-cost', 'car-service-cost', 'check-a-garage-quote'],
    body: h => `
<p>A timing belt (cambelt) and water pump at a UK independent garage typically costs <strong>${h.range('timing-belt-water-pump')}</strong>. On cars with a belt, it's one of the most important scheduled jobs.</p>

${h.table(['timing-belt-water-pump', 'wet-belt-puretech', 'water-pump', 'thermostat'])}

<h2>Why the cambelt matters</h2>
<p>It keeps the valves and pistons in step. On many engines a snapped belt means the pistons hit the valves, and the repair can cost more than the car is worth. Change it at the manufacturer's interval, in miles or years, whichever comes first. Bought a used car with no record of a change? It's usually worth doing.</p>

<h2>Why change the water pump too?</h2>
<p>On many engines the belt drives the pump, and most of the cost of either job is the labour to reach them. Doing both together avoids paying that labour twice. A kit usually includes the tensioner and pulleys.</p>
<p><strong>Auxiliary belt.</strong> The separate belt that drives the alternator and air con is often changed at the same time, and may appear on your quote as an extra.</p>

<h2>Wet belts</h2>
<p>Some petrol engines run the cambelt in oil, such as the 1.2 PureTech in many Peugeots, Citroëns and Vauxhalls, and early Ford 1.0 EcoBoosts. As the belt wears it can shed debris into the oil, which can cause serious engine damage.</p>
<p>A PureTech wet belt typically costs <strong>${h.range('wet-belt-puretech')}</strong>. <strong>Ford EcoBoost wet belts usually cost more, and aren't in our ranges yet.</strong></p>
<ul>
  <li><strong>Intervals vary.</strong> Ford quotes 10 years or 150,000 miles for the EcoBoost. Stellantis has cut the PureTech interval to 6 years or 62,000 miles.*</li>
  <li><strong>Follow the latest schedule</strong> for your car, not just the original handbook. A dealer can check by VIN.</li>
  <li><strong>Use the exact oil</strong> the manufacturer specifies. Wet belts are sensitive to the wrong oil.</li>
</ul>
${h.src('Motorpoint, What are wet belts?', 'https://www.motorpoint.co.uk/car-care/what-are-wet-belts')}

<h2>Belt or chain?</h2>
<p>Many engines use a timing chain instead. Chains have no routine change interval, but they stretch with wear, and some need replacing from around 100,000 miles. A rattle on a cold start can be a sign. Your handbook or any garage can tell you which your car has.</p>

<h2>Thermostat</h2>
<p>It controls engine temperature. A faulty one can cause overheating, or a slow warm-up with poor heater output. Usually a cheaper job, though on some cars it's built into a housing that's replaced as a unit.</p>
${h.cta('Check your cambelt quote')}
`,
  },

  {
    slug: 'alternator-and-starter-motor-cost',
    title: 'How much does an alternator or starter motor cost to replace?',
    description: 'Typical prices for replacing an alternator or starter motor, new versus reconditioned parts, and the warning signs.',
    related: ['check-a-garage-quote', 'engine-light-and-dpf-cost', 'cambelt-and-water-pump-cost'],
    body: h => `
<p>An alternator at a UK independent garage typically costs <strong>${h.range('alternator')}</strong> to replace. A starter motor typically costs <strong>${h.range('starter-motor')}</strong>.</p>

${h.table(['alternator', 'starter-motor'])}

<h2>New or reconditioned?</h2>
<p>Both are widely available reconditioned: rebuilt with new wearing parts, tested and guaranteed. Reconditioned usually sits near the bottom of our range, new near the top. Ask which you're getting, and how long the guarantee lasts.</p>

<h2>Alternator, starter or battery?</h2>
<p>These faults look alike, so get a proper test before parts are replaced.</p>
<ul>
  <li><strong>Alternator.</strong> Charges the battery while the engine runs. Signs: a battery light while driving, dim or flickering lights, or a new battery that keeps going flat.</li>
  <li><strong>Starter motor.</strong> Turns the engine over. Signs: a single click or a grind when you start it, with the dashboard lights staying bright.</li>
  <li><strong>Battery.</strong> A slow, laboured crank, especially on cold mornings. Much cheaper to fix.</li>
</ul>
<p>A charging test takes minutes. Ask what test showed the fault.</p>
${h.cta('Check your quote')}
`,
  },

  {
    slug: 'air-con-regas-cost',
    title: 'How much does an air con regas cost?',
    description: 'Typical air con regas prices for R134a and R1234yf cars, how to tell which gas your car uses, and when a regas won\'t help.',
    related: ['car-service-cost', 'check-a-garage-quote'],
    body: h => `
<p>An air con regas typically costs <strong>${h.range('air-con-regas-r134a')}</strong> on older cars using R134a gas, and <strong>${h.range('air-con-regas-r1234yf')}</strong> on newer cars using R1234yf. The newer gas costs much more.</p>

${h.table([['air-con-regas-r134a', null, 'Regas, older cars (R134a)'], ['air-con-regas-r1234yf', null, 'Regas, newer cars (R1234yf)']])}

<h2>Which gas does my car use?</h2>
<p>Cars first registered from 2017 almost all use R1234yf. Older cars usually use R134a, though some switched earlier. A sticker under the bonnet, usually near the catch, names the gas.</p>

<h2>When a regas helps</h2>
<p>Systems lose a little gas over the years, so the air slowly gets less cold. If it blows warm or barely cool, a regas often restores it. Run the air con regularly, even in winter: it keeps the system healthy and clears a misted screen faster.</p>

<h2>When it won't</h2>
<p>A regas doesn't fix a leak. If the system is empty, or loses its cold within weeks, the leak needs finding first. Expect a leak test, usually around £20, on top. A failed compressor is a different repair entirely.</p>
${h.cta('Check your air con quote')}
`,
  },

  {
    slug: 'suspension-repair-cost',
    title: 'Suspension repair costs: springs, ball joints, track rod ends and wheel bearings',
    description: 'Typical prices for common suspension and steering repairs, many of them MOT failures, and the signs to look for.',
    related: ['mot-cost-and-advisories', 'brake-pads-and-discs-cost', 'check-a-garage-quote'],
    body: h => `
<p>Suspension and steering faults are among the most common MOT failures. Typical prices at UK independent garages:</p>

${h.table(['front-coil-spring', 'rear-coil-spring', 'lower-ball-joint', 'track-rod-end', 'wheel-bearing', 'wheel-alignment'])}

<h2>Coil springs</h2>
<p>Springs snap, usually at the bottom coil, from corrosion and potholes. A broken spring is an MOT failure. They're replaced in pairs on an axle so the car sits level. Our price is for a pair.</p>

<h2>Ball joints and track rod ends</h2>
<p>Worn joints develop play: knocking over bumps, vague steering or uneven tyre wear. Excessive play is an MOT failure. Prices are per joint, so check whether the quote is for one side or both. After a track rod end, the alignment should be checked. Ask if that's included.</p>

<h2>Wheel bearings</h2>
<p>A worn bearing hums or rumbles, louder with speed, and may change as you steer. Our price is for one bearing. On many modern cars it comes as part of the hub, which costs more.</p>

<h2>Wheel alignment</h2>
<p>The car pulls, the steering wheel isn't straight, or tyres wear on one edge? The alignment may be out. Our range covers the front wheels. Four-wheel alignment costs more.</p>
${h.cta('Check your suspension quote')}
`,
  },

  {
    slug: 'windscreen-replacement-cost',
    title: 'How much does a windscreen replacement cost?',
    description: 'Typical windscreen replacement prices with and without a camera, why recalibration matters, and how insurance can help.',
    related: ['mot-cost-and-advisories', 'check-a-garage-quote'],
    body: h => `
<p>A windscreen typically costs <strong>${h.range('windscreen-replacement', 'no-camera')}</strong> to replace on a car without a windscreen camera, and <strong>${h.range('windscreen-replacement', 'camera')}</strong> with one, because the camera has to be recalibrated.</p>

${h.table([['windscreen-replacement', 'no-camera', 'Windscreen, no camera'], ['windscreen-replacement', 'camera', 'Windscreen with camera recalibration']])}

<h2>Does my car have a camera?</h2>
<p>Look at the top of the screen from outside, behind the mirror. A camera housing there serves safety systems such as lane keeping, traffic sign recognition or automatic emergency braking.</p>

<h2>Why recalibration matters</h2>
<p>Without it, the camera may misread the road and safety systems can react late, or not at all. Make sure the quote includes recalibration, and get confirmation it was done.</p>

<h2>Check your insurance first</h2>
<p>Many comprehensive policies include glass cover. Before you book:</p>
<ul>
  <li><strong>The excess.</strong> You usually pay only the glass excess. It's often higher if you don't use the insurer's chosen glass company.</li>
  <li><strong>No-claims discount.</strong> A glass claim often doesn't affect it, but check your policy.</li>
  <li><strong>Recalibration.</strong> Check the claim covers the camera recalibration as well as the glass.</li>
  <li><strong>Declaring it.</strong> Some insurers ask about glass claims at renewal or when you switch, so keep a note of it.</li>
</ul>

<h2>Chips, cracks and the MOT</h2>
<p>A small chip can often be repaired, which is far cheaper. Fix chips before they spread.</p>
<p><strong>At the MOT,</strong> damage over 10mm in a 290mm-wide strip in front of the driver fails, as does damage over 40mm anywhere else the wipers clear. A neat repair doesn't count as damage.*</p>
${h.src('DVSA, MOT inspection manual for cars, section 3: visibility', 'https://www.gov.uk/guidance/mot-inspection-manual-for-private-passenger-and-light-commercial-vehicles/3-visibility')}
${h.cta('Check your windscreen quote')}
`,
  },

  {
    slug: 'engine-light-and-dpf-cost',
    title: 'Engine warning light diagnosis and DPF cleaning costs',
    description: 'What an engine management light diagnosis should cost, what a DPF is, and typical prices for a DPF clean.',
    related: ['alternator-and-starter-motor-cost', 'mot-cost-and-advisories', 'check-a-garage-quote'],
    body: h => `
<p>Diagnosing an engine management light at a UK independent garage typically costs <strong>${h.range('engine-management-light')}</strong>. A diesel particulate filter (DPF) clean typically costs <strong>${h.range('dpf-clean')}</strong>.</p>

${h.table(['engine-management-light', 'dpf-clean'])}

<h2>What a diagnosis involves</h2>
<p>The garage reads the fault codes, then finds the cause. A code points to an area, not always the exact part, so the investigation matters as much as the reading. The fee doesn't include the repair. Get the codes and findings in writing.</p>
<p><strong>Before any repair, ask:</strong> if this doesn't fix the fault, do I still pay? Agree it up front. See <a href="/guides/check-a-garage-quote">how to check a garage quote</a>.</p>
<p><strong>Light flashing, or car running badly?</strong> Get it checked straight away. A flashing light often means a misfire, which can damage the catalytic converter.</p>
<p>A light that stays on is a major MOT fail on most cars from 2003 onwards.*</p>
${h.src('DVSA, MOT inspection manual for cars, section 8: nuisance', 'https://www.gov.uk/guidance/mot-inspection-manual-for-private-passenger-and-light-commercial-vehicles/8-nuisance')}

<h2>What a DPF is</h2>
<p>A filter in a diesel's exhaust that traps soot, then burns it off on longer, faster runs. This is called regeneration. Mostly short, slow trips can stop it happening, and the filter blocks: usually a warning light and reduced power.</p>

<h2>Regenerate, clean or replace?</h2>
<ul>
  <li><strong>Forced regeneration.</strong> A diagnostic tool makes the car burn the soot off. Often the cheapest fix, and can cost less than our range.</li>
  <li><strong>Cleaning.</strong> A cleaning treatment, or off-car cleaning. This is what our range covers, but it rarely fixes a fully blocked filter. Ask what the garage will do if it doesn't work, and whether you still pay.</li>
  <li><strong>Replacement.</strong> If the filter is damaged or can't be cleaned. Much dearer.</li>
</ul>
<p>Removing a DPF from a car built with one is illegal, and the car will fail its MOT. Be wary of anyone offering to.</p>
${h.cta('Check your quote')}
`,
  },
];
