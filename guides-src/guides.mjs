// Guide content. Prices are never typed in here: use h.range(id) or h.table([...]) so they come
// from frontend/js/benchmarks.js. Only researched categories can be quoted (the build checks this).
// After editing, run: node scripts/build-guides.mjs

export const UPDATED = '10 December 2026';

export const GUIDES = [
  {
    slug: 'check-a-garage-quote',
    title: 'How to check a garage repair quote',
    description: 'What a fair quote should include, the questions to ask, and how to compare it with typical prices.',
    related: ['car-service-cost', 'mot-cost-and-advisories', 'brake-pads-and-discs-cost'],
    body: h => `
<p>A garage quote can be hard to judge. You can't see the part, you don't know how long the job takes, and the person explaining it is the one who will be paid. This guide covers what a fair quote should contain and how to check it before you say yes.</p>

<h2>1. Get it itemised and in writing</h2>
<p>Ask for the quote broken down into parts, labour and VAT. A single figure with no breakdown makes it hard to compare with anything. A written quote, by email or text, also gives you a record if the final bill turns out different.</p>
<p>Check whether you've been given a <strong>quote</strong> or an <strong>estimate</strong>. A quote is normally a firm price for the work described. An estimate is a best guess and the final bill can differ. If it's an estimate, ask the garage to call you before going over it.</p>

<h2>2. Check what the price includes</h2>
<ul>
  <li><strong>VAT.</strong> Most garages are VAT registered. A price "plus VAT" is 20% higher than it first looks.</li>
  <li><strong>Both sides or one?</strong> Brake pads, springs and discs are normally replaced in pairs on the same axle. Ball joints, track rod ends and wheel bearings are often priced per side.</li>
  <li><strong>Parts quality.</strong> Genuine (manufacturer) parts usually cost more than good aftermarket parts. Both can be fine; you just need to know which you're paying for.</li>
  <li><strong>Extras.</strong> Wheel alignment after steering work, recalibrating cameras after a windscreen, or a leak test before an air con regas can be legitimate add-ons. Ask whether they're included.</li>
</ul>

<h2>3. Compare it with a typical price</h2>
<p>Typical prices vary by job, region and car. Labour costs more in London and the South East, so a fair price there is higher than in the rest of the UK. For labour-heavy jobs, Kerbside's ranges are about 20% higher in London and 10% higher in the South East. Jobs that are mostly parts or a fixed fee, such as an MOT or an air con regas, cost much the same everywhere.</p>
<p>If your quote is well above the typical range, that's a reason to ask questions, not proof of overcharging. Premium cars, genuine parts and harder access can all push a fair price up. If it's well below, check what's included. A very cheap price sometimes leaves out part of the job.</p>
${h.cta()}

<h2>4. Ask the right questions</h2>
<ul>
  <li>Why does this need doing now? Is it a safety issue, an MOT failure, or something that can wait?</li>
  <li>Can you show me the worn part, or a photo of it?</li>
  <li>Are the parts genuine, or aftermarket? What guarantee comes with the parts and the labour?</li>
  <li>What's your hourly labour rate, and how many hours are you charging?</li>
</ul>
<p>A good garage won't mind any of these. Getting a second quote for anything expensive is normal and sensible.</p>

<h2>5. Know your rights</h2>
<p>Under the Consumer Rights Act 2015, a garage must carry out work with reasonable care and skill. If no price was agreed beforehand, the charge must be reasonable. A garage shouldn't do extra work you haven't agreed to. If you can't resolve a problem with the garage, Citizens Advice can help, and garages signed up to The Motor Ombudsman's code can be taken through its free dispute service.</p>
`,
  },

  {
    slug: 'car-service-cost',
    title: 'How much does a car service cost?',
    description: 'Typical prices for an interim service, a full service and a service with MOT, and what each should include.',
    related: ['mot-cost-and-advisories', 'brake-pads-and-discs-cost', 'check-a-garage-quote'],
    body: h => `
<p>A full service at a UK independent garage typically costs <strong>${h.range('full-service')}</strong>. An interim (oil and filter) service is less, and adding an MOT to a full service often costs only a little more than the service alone.</p>

${h.table(['interim-service', 'full-service', 'service-mot'])}

<h2>Interim, full or major?</h2>
<p><strong>Interim service.</strong> An oil and oil filter change plus basic safety checks: lights, tyres, fluid levels and brakes. Often recommended every six months or 6,000 miles for higher-mileage drivers.</p>
<p><strong>Full service.</strong> Everything in an interim service plus more filters (usually the air filter, and sometimes the fuel and cabin filters) and a more thorough inspection. Usually done once a year.</p>
<p><strong>Major service.</strong> A full service plus items due less often, such as spark plugs, brake fluid or coolant. It varies most between cars and garages, so it isn't in our ranges yet.</p>
<p>Garages use these names differently. Compare the checklists, not just the names.</p>

<h2>What pushes the price up</h2>
<ul>
  <li><strong>Engine size and oil type.</strong> Larger engines take more oil, and some cars need a specific, more expensive oil.</li>
  <li><strong>Main dealers.</strong> Dealer services usually cost more than independents, though some offer fixed-price menus for older cars.</li>
  <li><strong>Location.</strong> Labour costs more in London and the South East.</li>
  <li><strong>Extra work found.</strong> A service often turns up worn brakes, tyres or wiper blades. These should be quoted separately and only done if you agree.</li>
</ul>

<h2>Does a service have to follow the manufacturer's schedule?</h2>
<p>You don't have to use a main dealer to keep your warranty, as long as the garage follows the manufacturer's service schedule and uses parts of matching quality. Keep the invoices: they're your record that the service was done.</p>
${h.cta('Check your service quote')}
`,
  },

  {
    slug: 'mot-cost-and-advisories',
    title: 'MOT cost and what advisories mean',
    description: 'The maximum MOT fee, why some garages charge less, and what minor, major, dangerous and advisory items mean.',
    related: ['suspension-repair-cost', 'brake-pads-and-discs-cost', 'check-a-garage-quote'],
    body: h => `
<p>The maximum fee for a car MOT is set by the government at <strong>£54.85</strong>. Many test centres charge less, and a typical MOT costs <strong>${h.range('mot-test')}</strong>.</p>

<h2>Why are some MOTs so cheap?</h2>
<p>Some garages discount the MOT to win repair work. The test is the same at every approved test centre, so a cheap MOT isn't a worse test. Be ready for a list of repairs, though. You don't have to have them done at the test centre: you can take the car elsewhere for the repairs and a retest.</p>

<h2>When does a car need an MOT?</h2>
<p>In England, Scotland and Wales, a car needs its first MOT by the third anniversary of its registration, then every year. You can check when your car's MOT is due, and see its past results, by entering the registration on Kerbside.</p>

<h2>What the results mean</h2>
<ul>
  <li><strong>Dangerous.</strong> A fail. The car mustn't be driven until it's repaired. Driving a car in a dangerous condition can mean a fine of up to £2,500, a driving ban and 3 penalty points.</li>
  <li><strong>Major.</strong> A fail. The fault needs repairing straight away.</li>
  <li><strong>Minor.</strong> A pass. There's a problem that should be repaired as soon as possible.</li>
  <li><strong>Advisory.</strong> A pass. Something is wearing and should be watched, or fixed before it gets worse.</li>
</ul>

<h2>Should I fix advisories?</h2>
<p>An advisory isn't a fail, but it's a warning. Common ones are brake pads or discs wearing, tyres close to the legal limit, slight play in a suspension joint, or corrosion. Many advisories become next year's fail if they're left. Ask the garage how urgent each one is, and get prices for the ones that matter. Kerbside shows your car's previous advisories when you search the registration, so you can see whether something has been flagged before.</p>

<h2>Common MOT repairs and typical prices</h2>
${h.table(['front-pads', 'front-pads-discs', 'track-rod-end', 'lower-ball-joint', 'front-coil-spring', 'wheel-bearing'])}
${h.cta('Check your MOT repair quote')}
`,
  },

  {
    slug: 'brake-pads-and-discs-cost',
    title: 'How much do brake pads and discs cost to replace?',
    description: 'Typical prices for front and rear brake pads, pads and discs, and a brake fluid change, with the signs they need doing.',
    related: ['mot-cost-and-advisories', 'check-a-garage-quote', 'suspension-repair-cost'],
    body: h => `
<p>Replacing front brake pads at a UK independent garage typically costs <strong>${h.range('front-pads')}</strong>. If the discs need replacing too, expect <strong>${h.range('front-pads-discs')}</strong>. Prices are for both sides of one axle.</p>

${h.table(['front-pads', 'front-pads-discs', 'rear-pads', 'brake-fluid-change'])}

<h2>Pads only, or pads and discs?</h2>
<p>Pads wear faster than discs, so you'll often replace pads two or three times for each set of discs. Discs need replacing when they're worn below the minimum thickness stamped on them, badly scored, or warped. A warped disc usually causes vibration through the steering wheel or brake pedal when you brake.</p>
<p>If a garage recommends new discs, it's fair to ask for the measured thickness against the minimum, or a photo of the disc surface.</p>

<h2>Signs your brakes need attention</h2>
<ul>
  <li>Squealing or grinding when you brake. Grinding can mean the pad is worn to the metal, which damages the disc.</li>
  <li>A brake warning light on the dashboard.</li>
  <li>The car pulling to one side under braking.</li>
  <li>Vibration through the pedal or steering wheel.</li>
  <li>A soft or spongy pedal. This can point to the brake fluid or a hydraulic fault, so get it checked straight away.</li>
</ul>

<h2>Brake fluid</h2>
<p>Brake fluid absorbs moisture over time, which reduces braking performance. Many manufacturers specify a change every two years; check your service schedule. It's a cheap job, and often added to a service.</p>

<h2>Why prices vary</h2>
<p>Performance cars, large SUVs and cars with electronic parking brakes can cost more, because the parts are bigger or the job takes longer. Front brakes usually cost more than rear, because they do most of the braking and the parts are larger.</p>
${h.cta('Check your brake quote')}
`,
  },

  {
    slug: 'clutch-replacement-cost',
    title: 'How much does a clutch replacement cost?',
    description: 'The typical price of a clutch replacement, why it varies so much, and the signs your clutch is going.',
    related: ['check-a-garage-quote', 'cambelt-and-water-pump-cost', 'car-service-cost'],
    body: h => `
<p>A clutch replacement on a manual car at a UK independent garage typically costs <strong>${h.range('clutch')}</strong>. Most of that is labour: the gearbox usually has to come out to reach the clutch.</p>

${h.table(['clutch'])}

<h2>Why clutch prices vary so much</h2>
<ul>
  <li><strong>Dual-mass flywheel.</strong> Many diesels and some petrol cars have a dual-mass flywheel, which smooths out engine vibration. If it's worn, replacing it with the clutch can add several hundred pounds. Ask whether your car has one and whether it's included in the quote.</li>
  <li><strong>Access.</strong> On some cars the job takes much longer, for example four-wheel drive models or cars with tightly packed engine bays.</li>
  <li><strong>Parts.</strong> A clutch kit normally includes the clutch plate, pressure plate and release bearing. Check the quote is for the full kit.</li>
</ul>

<h2>Signs your clutch is wearing out</h2>
<ul>
  <li><strong>Slipping.</strong> Engine revs rise but the car doesn't speed up to match, especially in higher gears or going uphill.</li>
  <li><strong>High biting point.</strong> The clutch only engages near the top of the pedal travel.</li>
  <li><strong>Difficulty changing gear,</strong> or grinding when you select a gear.</li>
  <li><strong>Noise or judder</strong> when you press or release the pedal.</li>
</ul>

<h2>Automatic cars</h2>
<p>Automatic and dual-clutch gearboxes work differently, and repairs are priced differently. Kerbside's clutch range is for manual cars. If the checker asks about your gearbox, choose "Automatic" and we'll tell you how that affects the result.</p>
${h.cta('Check your clutch quote')}
`,
  },

  {
    slug: 'cambelt-and-water-pump-cost',
    title: 'How much does a cambelt and water pump change cost?',
    description: 'Typical prices for a timing belt and water pump, a water pump alone, and a thermostat, and why the belt matters.',
    related: ['clutch-replacement-cost', 'car-service-cost', 'check-a-garage-quote'],
    body: h => `
<p>Replacing a timing belt (cambelt) with the water pump at a UK independent garage typically costs <strong>${h.range('timing-belt-water-pump')}</strong>. It's one of the most important scheduled jobs on cars that have a belt.</p>

${h.table(['timing-belt-water-pump', 'water-pump', 'thermostat'])}

<h2>Why the cambelt matters</h2>
<p>The cambelt keeps the engine's valves and pistons in step. On many engines, if the belt snaps, the pistons hit the valves, and the repair can cost far more than the belt change, sometimes more than the car is worth. That's why manufacturers set a change interval, in miles or years, whichever comes first.</p>
<p>Your handbook or service schedule gives the interval for your engine. If you've bought a used car and there's no record of the belt being changed, it's usually worth doing for peace of mind.</p>

<h2>Why change the water pump at the same time?</h2>
<p>On many engines the cambelt drives the water pump, and most of the cost of either job is the labour to get to them. Changing both together avoids paying that labour twice if the pump fails later. A cambelt kit usually also includes the tensioner and pulleys.</p>

<h2>Does my car have a belt or a chain?</h2>
<p>Many engines use a timing chain instead of a belt. Chains are designed to last much longer and don't have a routine change interval, though they can wear. Your handbook, a main dealer or any garage can tell you which your car has. If it has a chain, you won't need this job on a schedule.</p>

<h2>Thermostat</h2>
<p>The thermostat controls the engine's temperature. A faulty one can make the engine overheat, or take a long time to warm up, with poor heater output. It's usually a cheaper job, though on some cars the thermostat is built into a housing that has to be replaced as a unit.</p>
${h.cta('Check your cambelt quote')}
`,
  },

  {
    slug: 'alternator-and-starter-motor-cost',
    title: 'How much does an alternator or starter motor cost to replace?',
    description: 'Typical prices for replacing an alternator or starter motor, new versus reconditioned parts, and the warning signs.',
    related: ['check-a-garage-quote', 'engine-light-and-dpf-cost', 'cambelt-and-water-pump-cost'],
    body: h => `
<p>Replacing an alternator at a UK independent garage typically costs <strong>${h.range('alternator')}</strong>. A starter motor typically costs <strong>${h.range('starter-motor')}</strong>.</p>

${h.table(['alternator', 'starter-motor'])}

<h2>New or reconditioned?</h2>
<p>Both parts are widely available reconditioned: rebuilt with new wearing components and tested. A reconditioned alternator is usually towards the bottom of our range and a new one towards the top. Reconditioned parts normally come with a guarantee. Ask which you're being quoted for, and how long the guarantee lasts.</p>

<h2>Is it the alternator, starter or battery?</h2>
<p>These three faults can look alike, so a proper test matters before parts are replaced.</p>
<ul>
  <li><strong>Alternator.</strong> It charges the battery while the engine runs. Signs of failure: a battery warning light while driving, dim or flickering lights, or a battery that keeps going flat even after it's replaced.</li>
  <li><strong>Starter motor.</strong> It turns the engine over to start it. Signs of failure: a single click or a grinding noise when you turn the key, with the dashboard lights staying bright.</li>
  <li><strong>Battery.</strong> A slow, laboured crank, especially on cold mornings, often points to the battery, which is much cheaper to replace.</li>
</ul>
<p>A garage can test the battery and charging system in a few minutes. If a quote is for an alternator or starter, it's reasonable to ask what test showed the fault.</p>
${h.cta('Check your quote')}
`,
  },

  {
    slug: 'air-con-regas-cost',
    title: 'How much does an air con regas cost?',
    description: 'Typical air con regas prices for R134a and R1234yf cars, how to tell which gas your car uses, and when a regas won\'t help.',
    related: ['car-service-cost', 'check-a-garage-quote'],
    body: h => `
<p>An air con regas typically costs <strong>${h.range('air-con-regas-r134a')}</strong> on older cars that use R134a gas, and <strong>${h.range('air-con-regas-r1234yf')}</strong> on newer cars that use R1234yf. The newer gas costs much more, which is why the price gap is large.</p>

${h.table([['air-con-regas-r134a', null, 'Regas, older cars (R134a)'], ['air-con-regas-r1234yf', null, 'Regas, newer cars (R1234yf)']])}

<h2>Which gas does my car use?</h2>
<p>Cars first registered from 2017 almost all use R1234yf. Older cars usually use R134a, though some models switched earlier. The quickest way to check is the sticker under the bonnet, usually on the front panel near the bonnet catch, which names the refrigerant.</p>

<h2>Signs your air con needs a regas</h2>
<p>Air con systems slowly lose a little gas over the years, so it's normal for the air to become less cold over time. If it blows warm, or only slightly cool, a regas often restores it. Running the air con regularly, even in winter, helps keep the system in good condition. It also clears a misted windscreen faster.</p>

<h2>When a regas won't fix it</h2>
<p>A regas tops the system up; it doesn't fix a leak. If the system is empty or loses its cold again within weeks, there's likely a leak, and the garage will need to find it first. Expect a leak test, usually around £20, on top. Other faults, such as a failed compressor, need a different repair entirely.</p>
${h.cta('Check your air con quote')}
`,
  },

  {
    slug: 'suspension-repair-cost',
    title: 'Suspension repair costs: springs, ball joints, track rod ends and wheel bearings',
    description: 'Typical prices for common suspension and steering repairs, many of them MOT failures, and the signs to look for.',
    related: ['mot-cost-and-advisories', 'brake-pads-and-discs-cost', 'check-a-garage-quote'],
    body: h => `
<p>Suspension and steering faults are among the most common MOT failures. Here are typical prices at UK independent garages for the usual repairs.</p>

${h.table(['front-coil-spring', 'rear-coil-spring', 'lower-ball-joint', 'track-rod-end', 'wheel-bearing', 'wheel-alignment'])}

<h2>Coil springs</h2>
<p>Springs can snap, usually at the bottom coil, often from corrosion and potholes. A broken spring is an MOT failure. Springs are normally replaced in pairs on the same axle, so the car sits level and handles evenly. Our prices are for a pair.</p>

<h2>Ball joints and track rod ends</h2>
<p>These joints connect the suspension and steering to the wheels. When they wear, they develop play, which can cause knocking over bumps, vague steering or uneven tyre wear. Excessive play is an MOT failure. Prices are per joint, so check whether your quote is for one side or both.</p>
<p>After a track rod end is replaced, the wheel alignment (tracking) should be checked and adjusted. Ask whether that's included.</p>

<h2>Wheel bearings</h2>
<p>A worn wheel bearing usually makes a humming or rumbling noise that gets louder with speed, and may change when you steer left or right. Our price is for one bearing. On many modern cars the bearing comes as part of the hub, which can make it more expensive.</p>

<h2>Wheel alignment</h2>
<p>If the car pulls to one side, the steering wheel isn't straight, or the tyres are wearing on one edge, the alignment may be out. Our range covers the front wheels. Four-wheel alignment usually costs more.</p>
${h.cta('Check your suspension quote')}
`,
  },

  {
    slug: 'windscreen-replacement-cost',
    title: 'How much does a windscreen replacement cost?',
    description: 'Typical windscreen replacement prices with and without a camera, why recalibration matters, and how insurance can help.',
    related: ['mot-cost-and-advisories', 'check-a-garage-quote'],
    body: h => `
<p>A windscreen replacement typically costs <strong>${h.range('windscreen-replacement', 'no-camera')}</strong> on a car without a windscreen camera, and <strong>${h.range('windscreen-replacement', 'camera')}</strong> on a car with one, because the camera has to be recalibrated afterwards.</p>

${h.table([['windscreen-replacement', 'no-camera', 'Windscreen, no camera'], ['windscreen-replacement', 'camera', 'Windscreen with camera recalibration']])}

<h2>Does my car have a windscreen camera?</h2>
<p>Look at the top of the windscreen from outside, behind the rear-view mirror. If there's a camera housing there, it's used by safety systems such as lane keeping assist, traffic sign recognition or automatic emergency braking.</p>

<h2>Why recalibration matters</h2>
<p>After a new screen is fitted, the camera has to be recalibrated so it sees the road correctly. If it isn't, safety systems may react late, or not at all. Make sure your quote includes recalibration, and ask for confirmation that it's been done.</p>

<h2>Check your insurance first</h2>
<p>Many comprehensive policies include glass cover. You may only pay an excess, and a glass claim often doesn't affect your no-claims discount. Check your policy before paying for a screen yourself.</p>

<h2>Chips, cracks and the MOT</h2>
<p>A small chip can often be repaired instead of replacing the screen, which is much cheaper and quicker. Damage in the driver's line of sight is judged more strictly at the MOT than damage elsewhere on the screen, so get chips looked at early, before they spread into a crack.</p>
${h.cta('Check your windscreen quote')}
`,
  },

  {
    slug: 'engine-light-and-dpf-cost',
    title: 'Engine warning light diagnosis and DPF cleaning costs',
    description: 'What an engine management light diagnosis should cost, what a DPF is, and typical prices for a DPF clean.',
    related: ['alternator-and-starter-motor-cost', 'mot-cost-and-advisories', 'check-a-garage-quote'],
    body: h => `
<p>Diagnosing an engine management light at a UK independent garage typically costs <strong>${h.range('engine-management-light')}</strong>. Cleaning a diesel particulate filter (DPF) typically costs <strong>${h.range('dpf-clean')}</strong>.</p>

${h.table(['engine-management-light', 'dpf-clean'])}

<h2>What an engine light diagnosis involves</h2>
<p>The garage plugs a diagnostic tool into the car to read fault codes, then investigates what's causing them. A fault code points to an area, not always to the exact part, so the investigation matters as much as the reading. The diagnosis fee doesn't include the repair. Ask for the fault codes and the garage's findings in writing.</p>
<p>If the light is <strong>flashing</strong>, or the car is running badly, stop and get it checked straight away. A flashing light often means a misfire that can damage the catalytic converter. An engine warning light that stays on is also an MOT failure.</p>

<h2>What a DPF is</h2>
<p>Diesel cars have a diesel particulate filter in the exhaust that traps soot. The filter cleans itself by burning the soot off on longer, faster journeys. This is called regeneration. Cars that mostly do short, slow trips may not regenerate often enough, and the filter blocks, usually with a warning light and reduced power.</p>

<h2>Clean, regenerate or replace?</h2>
<ul>
  <li><strong>Forced regeneration.</strong> The garage uses a diagnostic tool to make the car burn the soot off. This is often the cheapest fix and can cost less than our range.</li>
  <li><strong>Cleaning.</strong> A cleaning treatment, or removing the filter for off-car cleaning. This is what our range covers.</li>
  <li><strong>Replacement.</strong> If the filter is damaged or can't be cleaned. This costs much more.</li>
</ul>
<p>It's illegal to remove a DPF from a car that was built with one, and the car will fail its MOT. Be wary of any offer to remove it.</p>
${h.cta('Check your quote')}
`,
  },
];
