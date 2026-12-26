// The cards on the "What's in my medicine cabinet" page for families (tool "medicineCabinet"):
// the medicines and supplies kept at home, each with what it's for, why the plain store brand,
// side effects to look out for, what not to mix it with and store prices, then the things left
// out of the cabinet and why. Drawn by components/medicine/MedicineCabinet.astro.
//
// Medical facts were checked against AAP (HealthyChildren.org), FDA, CDC, MedlinePlus and the
// DailyMed Drug Facts labels listed under Sources. "Do not mix with" comes from each product's
// Drug Facts label, plus MedlinePlus for SSRIs and SNRIs with ibuprofen and heart rhythm
// medicines with loperamide. Prices were checked on Costco, Walmart and Amazon on November 30,
// 2026. WHEN YOU CHANGE THESE FACTS, SET contentUpdated FOR medicineCabinet IN data/tools.ts.

export const CABINET_HTML = `
  <p class="disclaimer">This page is general information for families, not medical advice for your child. Talk with your child's doctor or pharmacist before giving any medicine, especially to a baby or a child under 2, and use the dose on the label or the one your doctor gives you.{{DOSE_CALCULATOR}} Prices were checked on each store's website on November 30, 2026, and change often. In an emergency, call 911. For a possible poisoning, call Poison Help at <span class="call">1-800-222-1222</span>.</p>

  <section id="in" aria-labelledby="in-h">
    <h2 id="in-h">In my cabinet</h2>

    <div class="deck">
    <article class="card" id="acetaminophen">
      <button class="face" type="button" aria-expanded="false" aria-controls="acetaminophen-back">
        <span class="title">Acetaminophen</span><span class="also"><span class="brand">Brand name: Tylenol</span> <span class="use">Treats fever and pain.</span></span>
        <span class="foot"><span class="stat">From $3.48</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="acetaminophen-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Fever and pain.</li><li>A fever is the body fighting an illness. The goal of treating it is to make your child comfortable, not to bring the number down.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Store-brand acetaminophen has the same active ingredient, strength, safety and quality as Tylenol, and costs less.</li><li>It has one ingredient. Pediatricians advise against multi-ingredient medicines for children under 6, and combination products make it easy to give a double dose by accident.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>Too much acetaminophen can cause liver damage. This includes taking two products that both contain it.</li><li>Adults should not take more than 4,000 mg a day from all sources. The label on 500 mg caplets sets a lower limit, 6 caplets (3,000 mg) in 24 hours, unless a doctor says otherwise.</li><li>For a child under 2, ask your child's doctor or pharmacist for the dose.</li><li>For a baby under 3 months with a temperature of 100.4°F or higher, call the doctor now, day or night, or go to the emergency room if you can't reach anyone right away.</li></ul></div>
        <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>Any other medicine that contains acetaminophen, prescription or over the counter. If you're not sure whether a medicine has it, ask a pharmacist.</li><li>Warfarin, a blood thinner. Ask a doctor or pharmacist first.</li><li>Alcohol. For adults, 3 or more drinks a day raises the risk of liver damage.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Costco</td><td>Kirkland 500 mg, 1,000 caplets</td><td class="num">$9.99</td><td class="num">1.0¢ per caplet</td></tr>
              <tr><td>Walmart</td><td>Equate 500 mg, 2 × 250 caplets</td><td class="num">$7.98</td><td class="num">1.6¢ per caplet</td></tr>
              <tr><td>Amazon</td><td>GoodSense 500 mg, 500 caplets</td><td class="num">$6.78</td><td class="num">1.4¢ per caplet</td></tr>
              <tr><td>Costco</td><td>Children's Tylenol dye-free liquid, 12 fl oz</td><td class="num">$18.99</td><td class="num">26.8¢ per 5 mL</td></tr>
              <tr><td>Walmart</td><td>Equate children's liquid, 4 fl oz</td><td class="num">$3.48</td><td class="num">14.7¢ per 5 mL</td></tr>
              <tr><td>Amazon</td><td>Basic Care children's liquid, 4 fl oz</td><td class="num">$4.99</td><td class="num">21.1¢ per 5 mL</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="acetaminophen" data-name="Acetaminophen">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="ibuprofen">
      <button class="face" type="button" aria-expanded="false" aria-controls="ibuprofen-back">
        <span class="title">Ibuprofen</span><span class="also"><span class="brand">Brand names: Motrin, Advil</span> <span class="use">Treats fever and pain, including pain with swelling.</span></span>
        <span class="foot"><span class="stat">From $4.16</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="ibuprofen-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Fever and pain, including pain with swelling.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Store-brand ibuprofen has the same active ingredient, strength, safety and quality as Motrin and Advil, and costs less.</li><li>Like acetaminophen, it is a single-ingredient medicine, so you know exactly what you are giving.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>Don't give it to a baby under 6 months unless your doctor says to.</li><li>It can upset the stomach. Giving it with food or milk helps.</li><li>Other common side effects: constipation, gas, dizziness, nervousness and ringing in the ears.</li><li>Rarely, it can cause ulcers or bleeding in the stomach or intestine.</li><li>The label carries a warning about a higher risk of heart attack and stroke, which may be greater with long-term use.</li></ul></div>
        <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>Other NSAIDs, such as aspirin or naproxen (Aleve).</li><li>Blood thinners, or steroid medicines such as prednisone. Both raise the chance of stomach bleeding.</li><li>Antidepressants called SSRIs or SNRIs, such as sertraline (Zoloft) or duloxetine (Cymbalta). Ask a doctor first.</li><li>Diuretics (water pills). Ask a doctor first.</li><li>Daily aspirin taken for the heart. Ibuprofen may make it work less well.</li><li>Alcohol. For adults, 3 or more drinks a day raises the chance of stomach bleeding.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Costco</td><td>Kirkland 200 mg, 1,000 tablets</td><td class="num">$13.99</td><td class="num">1.4¢ per tablet</td></tr>
              <tr><td>Walmart</td><td>Equate 200 mg, 500 tablets</td><td class="num">$7.98</td><td class="num">1.6¢ per tablet</td></tr>
              <tr><td>Amazon</td><td>Basic Care 200 mg, 500 tablets</td><td class="num">$7.89</td><td class="num">1.6¢ per tablet</td></tr>
              <tr><td>Costco</td><td>Children's Motrin dye-free liquid, 12 fl oz</td><td class="num">$18.99</td><td class="num">26.8¢ per 5 mL</td></tr>
              <tr><td>Walmart</td><td>Equate children's dye-free liquid, 4 fl oz</td><td class="num">$4.16</td><td class="num">17.6¢ per 5 mL</td></tr>
              <tr><td>Amazon</td><td>Amazon Basics children's liquid, 4 fl oz</td><td class="num">$4.75</td><td class="num">20.1¢ per 5 mL</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="ibuprofen" data-name="Ibuprofen">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="cetirizine">
      <button class="face" type="button" aria-expanded="false" aria-controls="cetirizine-back">
        <span class="title">Cetirizine</span><span class="also"><span class="brand">Brand name: Zyrtec</span> <span class="use">Treats allergy symptoms such as a runny nose or itchy eyes.</span></span>
        <span class="foot"><span class="stat">From $8.08</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="cetirizine-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Allergy symptoms such as a runny nose, sneezing, itchy and watery eyes, and an itchy nose or throat.</li><li>One dose lasts the day.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Store-brand cetirizine has the same active ingredient, strength, safety and quality as Zyrtec, and costs less.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>Drowsiness can happen. Alcohol and sedatives make it worse.</li><li>For a child under 2, ask a doctor before using it.</li></ul></div>
        <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>Sedatives or tranquilizers. Ask a doctor or pharmacist first, since they add to the drowsiness.</li><li>Alcohol, which also adds to the drowsiness.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Costco</td><td>Kirkland Aller-Tec 10 mg, 365 tablets</td><td class="num">$17.99</td><td class="num">4.9¢ per tablet</td></tr>
              <tr><td>Walmart</td><td>Equate 10 mg, 365 tablets</td><td class="num">$20.88</td><td class="num">5.7¢ per tablet</td></tr>
              <tr><td>Amazon</td><td>Basic Care 10 mg, 365 tablets</td><td class="num">$10.22</td><td class="num">2.8¢ per tablet</td></tr>
              <tr><td>Walmart</td><td>Equate children's dye-free liquid, 8 fl oz</td><td class="num">$10.94</td><td class="num">23.1¢ per 5 mL</td></tr>
              <tr><td>Amazon</td><td>Amazon Basics children's dye-free liquid, 8 fl oz</td><td class="num">$8.08</td><td class="num">17.1¢ per 5 mL</td></tr>
            </tbody></table></div>
          <p class="pnote">Costco's site doesn't carry the children's liquid.</p>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="cetirizine" data-name="Cetirizine">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="polyethylene-glycol-3350">
      <button class="face" type="button" aria-expanded="false" aria-controls="polyethylene-glycol-3350-back">
        <span class="title">Polyethylene glycol 3350</span><span class="also"><span class="brand">Brand name: MiraLAX</span> <span class="use">Treats occasional constipation.</span></span>
        <span class="foot"><span class="stat">From $6.72</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="polyethylene-glycol-3350-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Occasional constipation. It usually works within 1 to 3 days.{{CONSTIPATION}}</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Store-brand PEG 3350 is the same active ingredient as MiraLAX and costs less.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>Loose, watery or more frequent stools.</li><li>The label covers ages 17 and up. For a child 16 or younger, ask your doctor first.</li><li>Stop and call a doctor for rectal bleeding, diarrhea, or nausea, bloating, cramping or belly pain that gets worse.</li><li>Don't use it for more than 7 days unless a doctor tells you to.</li></ul></div>
        <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>Prescription medicines in general. The label asks you to check with a doctor or pharmacist first if you take one, but it doesn't name any specific medicine.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Costco</td><td>MiraLAX, 68 doses</td><td class="num">$39.99</td><td class="num">58.8¢ per dose</td></tr>
              <tr><td>Walmart</td><td>Equate ClearLAX, 45 doses</td><td class="num">$16.47</td><td class="num">36.6¢ per dose</td></tr>
              <tr><td>Amazon</td><td>Amazon Basics ClearLax, 8.3 oz (about 14 doses)</td><td class="num">$6.72</td><td class="num">48¢ per dose</td></tr>
            </tbody></table></div>
          <p class="pnote">One dose is 17 g. The Amazon dose count is worked out from the container size.</p>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="polyethylene-glycol-3350" data-name="Polyethylene glycol 3350">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="oral-rehydration-solution">
      <button class="face" type="button" aria-expanded="false" aria-controls="oral-rehydration-solution-back">
        <span class="title">Oral rehydration solution</span><span class="also"><span class="brand">Brand name: Pedialyte</span> <span class="use">Replaces the fluid and salts lost with vomiting or diarrhea.</span></span>
        <span class="foot"><span class="stat">From $3.58</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="oral-rehydration-solution-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Replacing the fluid and salts a child loses with vomiting or diarrhea. Dehydration is the real danger with a stomach bug.</li><li>Give small amounts often, such as 5 mL every 5 minutes.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Sports drinks, soda and juice have too little sodium and too much sugar to rehydrate a sick child. This has the right balance.</li><li>Store brands are the same kind of product as Pedialyte for less.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>Side effects are uncommon when it's given as directed.</li><li>Use an oral rehydration solution (Pedialyte or a store brand), not a sports drink or energy-drink electrolyte powder. For a baby under 1, the label says to check with your doctor first.</li></ul></div>
        <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>No medicine interactions are listed.</li><li>Don't add water to the ready-to-drink kind. It's already mixed to the right strength.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Walmart</td><td>Equate Children's Electrolyte Solution, 1 liter</td><td class="num">$3.58</td><td class="num">$3.58 per liter</td></tr>
              <tr><td>Amazon</td><td>Amazon Basics electrolyte solution, unflavored, 1 liter</td><td class="num">$3.81</td><td class="num">$3.81 per liter</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="oral-rehydration-solution" data-name="Oral rehydration solution">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="hydrocortisone-1-cream">
      <button class="face" type="button" aria-expanded="false" aria-controls="hydrocortisone-1-cream-back">
        <span class="title">Hydrocortisone 1% cream</span><span class="also"><span class="brand">Brand name: Cortizone-10</span> <span class="use">Calms itching from rashes, eczema and insect bites.</span></span>
        <span class="foot"><span class="stat">From $3.73</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="hydrocortisone-1-cream-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Itching from minor skin irritation and rashes, such as eczema and insect bites.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Store-brand 1% hydrocortisone has the same active ingredient at the same strength as the name brands, for less.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>Burning, itching, irritation or dryness where it's applied.</li><li>Children absorb more of it through the skin, for their size, than adults do.</li><li>For a child under 2, ask a doctor first.</li><li>Don't use it for diaper rash or in the eyes.</li><li>Apply no more than 3 to 4 times a day. Stop and see a doctor if the rash gets worse, lasts more than 7 days, or clears up and comes back.</li></ul></div>
        <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>Another hydrocortisone product, unless a doctor says to.</li><li>The label lists no other medicine interactions.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Walmart</td><td>Equate 1% cream, 2 oz</td><td class="num">$5.92</td><td class="num">$2.96 per oz</td></tr>
              <tr><td>Amazon</td><td>Amazon Basics 1% cream, 1 oz</td><td class="num">$3.73</td><td class="num">$3.73 per oz</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="hydrocortisone-1-cream" data-name="Hydrocortisone 1% cream">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="zinc-oxide-diaper-cream-40">
      <button class="face" type="button" aria-expanded="false" aria-controls="zinc-oxide-diaper-cream-40-back">
        <span class="title">Zinc oxide diaper cream (40%)</span><span class="also"><span class="brand">Brand name: Desitin Maximum Strength</span> <span class="use">Prevents and treats diaper rash.</span></span>
        <span class="foot"><span class="stat">From $3.99</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="zinc-oxide-diaper-cream-40-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Preventing and treating diaper rash. Put on a thick layer, and let the skin air-dry when you can.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Pediatricians say zinc oxide and petroleum jelly are both good choices, and fragrance-free products are best. Pricier creams with extra ingredients don't add much.</li><li>The Amazon Basics cream has the same 40% zinc oxide as Desitin Maximum Strength.</li><li>Skip antibiotic ointment for diaper rash.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>Skin irritation is uncommon. Stop if the rash gets worse.</li><li>See a doctor if the rash isn't better in 2 to 3 days, or if there are blisters, pus or a fever.</li></ul></div>
        <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>None. The label lists no medicine interactions.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Costco</td><td>Desitin Maximum Strength, 14.4 oz</td><td class="num">$22.99</td><td class="num">$1.60 per oz</td></tr>
              <tr><td>Walmart</td><td>Desitin Maximum Strength, 4 oz</td><td class="num">$6.98</td><td class="num">$1.75 per oz</td></tr>
              <tr><td>Amazon</td><td>Amazon Basics 40% zinc oxide, 4 oz</td><td class="num">$3.99</td><td class="num">$1.00 per oz</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="zinc-oxide-diaper-cream-40" data-name="Zinc oxide diaper cream (40%)">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="petroleum-jelly">
      <button class="face" type="button" aria-expanded="false" aria-controls="petroleum-jelly-back">
        <span class="title">Petroleum jelly</span><span class="also"><span class="brand">Brand names: Vaseline or Aquaphor</span> <span class="use">Keeps scrapes moist while they heal and protects dry skin.</span></span>
        <span class="foot"><span class="stat">From $2.40</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="petroleum-jelly-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Keeping scrapes and small cuts moist while they heal.</li><li>Protecting skin from diaper rash and dryness.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Dermatologists recommend plain petroleum jelly for wounds. Antibiotic ointments aren't needed for a wound you clean daily, and they can cause an itchy, painful rash called contact dermatitis.</li><li>Store-brand petroleum jelly does the same job for less.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>Side effects are rare.</li><li>For wounds, dermatologists suggest using it from a tube rather than a jar.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Walmart</td><td>Equate petroleum jelly, 13 oz</td><td class="num">$2.54</td><td class="num">19.5¢ per oz</td></tr>
              <tr><td>Amazon</td><td>Amazon Essentials petroleum jelly, 7.5 oz</td><td class="num">$2.40</td><td class="num">32¢ per oz</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="petroleum-jelly" data-name="Petroleum jelly">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="saline-nasal-gel">
      <button class="face" type="button" aria-expanded="false" aria-controls="saline-nasal-gel-back">
        <span class="title">Saline nasal gel</span><span class="also"><span class="brand">Brand name: Ayr</span> <span class="use">Moistens a dry, irritated nose.</span></span>
        <span class="foot"><span class="stat">From $3.62</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="saline-nasal-gel-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Moistening a dry, irritated nose, especially in dry winter air.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Saline isn't habit-forming. Decongestant sprays such as Afrin shouldn't be used more than a few days in a row.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>Side effects are uncommon. Stop if it stings or irritates.</li></ul></div>
        <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>None. There are no known medicine interactions.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Walmart</td><td>Ayr saline nasal gel, 0.5 oz</td><td class="num">$3.62</td><td class="num">$7.24 per oz</td></tr>
              <tr><td>Amazon</td><td>Ayr saline nasal gel, 1 oz</td><td class="num">$5.99</td><td class="num">$5.99 per oz</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="saline-nasal-gel" data-name="Saline nasal gel">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="hypertonic-saline-nasal-spray">
      <button class="face" type="button" aria-expanded="false" aria-controls="hypertonic-saline-nasal-spray-back">
        <span class="title">Hypertonic saline nasal spray</span><span class="also"><span class="brand">Brand name: NeilMed NasaMist</span> <span class="use">Rinses the nose and thins mucus during colds and allergies.</span></span>
        <span class="foot"><span class="stat">From $6.35</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="hypertonic-saline-nasal-spray-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Rinsing the nose and thinning mucus during colds and allergies.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Like the gel, saline spray isn't habit-forming. Decongestant sprays can be.</li><li>A 2025 review of allergy trials found salty (hypertonic) saline rinses eased nose symptoms in adults and children compared with regular saline or no rinse. A 2026 review in children found that saline rinses of either strength helped, though the evidence was weak. Both studied larger rinses for allergies, not sprays for colds, so it's unclear whether the salty kind beats regular saline.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>It may sting briefly.</li></ul></div>
        <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>None. It's salt water, and there are no known medicine interactions.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Walmart</td><td>NeilMed NasaMist Hypertonic, 4.5 oz</td><td class="num">$7.12</td><td class="num">$1.58 per oz</td></tr>
              <tr><td>Amazon</td><td>NeilMed NasaMist Hypertonic, 4.23 fl oz</td><td class="num">$6.35</td><td class="num">$1.50 per fl oz</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="hypertonic-saline-nasal-spray" data-name="Hypertonic saline nasal spray">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="manual-nasal-aspirator">
      <button class="face" type="button" aria-expanded="false" aria-controls="manual-nasal-aspirator-back">
        <span class="title">Manual nasal aspirator</span><span class="also"><span class="brand">Brand name: NoseFrida</span> <span class="use">Clears a baby's stuffy nose.</span></span>
        <span class="foot"><span class="stat">From $8.39</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="manual-nasal-aspirator-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Clearing a baby's stuffy nose. Put 2 saline drops in each nostril first to thin the mucus, then suction. Doing it before feeds helps babies eat.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>It's simple, has no batteries to fail, and a disposable filter sits between the baby's nose and the parent.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>Wiping the nose can irritate the skin, so be gentle.</li><li>Clean it after each use and replace the filter.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Walmart</td><td>NoseFrida SnotSucker (sold by an outside seller)</td><td class="num">$10.40</td><td class="num">$10.40 each</td></tr>
              <tr><td>Amazon</td><td>NoseFrida SnotSucker with 4 filters</td><td class="num">$8.39</td><td class="num">$8.39 each</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="manual-nasal-aspirator" data-name="Manual nasal aspirator">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="rubbing-alcohol-70">
      <button class="face" type="button" aria-expanded="false" aria-controls="rubbing-alcohol-70-back">
        <span class="title">Rubbing alcohol (70%)</span><span class="also"><span class="brand">Brand name: none, any store brand works</span> <span class="use">Cleans tools such as tweezers and the thermometer.</span></span>
        <span class="foot"><span class="stat">From $2.98</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="rubbing-alcohol-70-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Cleaning tools such as tweezers and the thermometer.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Store-brand 70% isopropyl alcohol is the same thing as any name brand.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>Don't use it to clean cuts. It damages the healthy tissue around a wound. Warm soapy water or tap water is better.</li><li>It's flammable and poisonous if swallowed. Store it out of children's reach.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Walmart</td><td>Equate 70% isopropyl alcohol, 32 fl oz</td><td class="num">$2.98</td><td class="num">9.3¢ per fl oz</td></tr>
              <tr><td>Amazon</td><td>Amazon Basics 70% isopropyl alcohol, 32 fl oz</td><td class="num">$8.99</td><td class="num">28.1¢ per fl oz</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="rubbing-alcohol-70" data-name="Rubbing alcohol (70%)">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="adhesive-bandages">
      <button class="face" type="button" aria-expanded="false" aria-controls="adhesive-bandages-back">
        <span class="title">Adhesive bandages</span><span class="also"><span class="brand">Brand name: Band-Aid</span> <span class="use">Covers small cuts and scrapes.</span></span>
        <span class="foot"><span class="stat">From $5.32</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="adhesive-bandages-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Covering small cuts and scrapes after you wash them with soap and water.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Store-brand bandages cover a cut just as well as name brands, often for half the price or less.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>The adhesive can irritate sensitive skin.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Costco</td><td>Band-Aid assorted, 201 count (sale price)</td><td class="num">$12.99</td><td class="num">6.5¢ each</td></tr>
              <tr><td>Walmart</td><td>Equate flexible fabric, 100 count</td><td class="num">$5.32</td><td class="num">5.3¢ each</td></tr>
              <tr><td>Amazon</td><td>Amazon Basics sheer and clear assorted, 280 count</td><td class="num">$6.79</td><td class="num">2.4¢ each</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="adhesive-bandages" data-name="Adhesive bandages">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="gauze-pads">
      <button class="face" type="button" aria-expanded="false" aria-controls="gauze-pads-back">
        <span class="title">Gauze pads</span><span class="also"><span class="brand">Brand name: none, any store brand works</span> <span class="use">Stops bleeding with pressure and covers scrapes too big for a bandage.</span></span>
        <span class="foot"><span class="stat">From $5.68</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="gauze-pads-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Pressing on a cut to stop bleeding, and covering scrapes too big for a bandage.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Plain store-brand gauze does the same job as name brands for less.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>None from the gauze itself. Changing it daily and keeping the wound moist with petroleum jelly helps it heal.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Walmart</td><td>Equate 4 × 4 gauze pads, 25 count</td><td class="num">$5.68</td><td class="num">22.7¢ each</td></tr>
              <tr><td>Amazon</td><td>Basic Care 4 × 4 gauze pads, 50 count</td><td class="num">$5.95</td><td class="num">11.9¢ each</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="gauze-pads" data-name="Gauze pads">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="paper-medical-tape">
      <button class="face" type="button" aria-expanded="false" aria-controls="paper-medical-tape-back">
        <span class="title">Paper medical tape</span><span class="also"><span class="brand">Brand name: Nexcare</span> <span class="use">Holds gauze in place.</span></span>
        <span class="foot"><span class="stat">From $3.44</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="paper-medical-tape-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Holding gauze over a wound.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Paper tape is gentle on skin and comes off easily, which matters on children.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>Any adhesive can irritate sensitive skin.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Walmart</td><td>Equate paper tape, 2 rolls (roll size not listed)</td><td class="num">$3.44</td><td class="num">$1.72 per roll</td></tr>
              <tr><td>Amazon</td><td>Nexcare Gentle Paper tape, 1 in × 10 yd, 2 rolls</td><td class="num">$4.99</td><td class="num">$2.50 per roll</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="paper-medical-tape" data-name="Paper medical tape">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="digital-thermometer">
      <button class="face" type="button" aria-expanded="false" aria-controls="digital-thermometer-back">
        <span class="title">Digital thermometer</span><span class="also"><span class="brand">Brand names: Vicks or any store brand</span> <span class="use">Checks for a fever.</span></span>
        <span class="foot"><span class="stat">From $5.74</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="digital-thermometer-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Checking for a fever.</li><li>Rectal readings are the most accurate, especially for babies under 3 months. Oral readings aren't recommended until age 4. Underarm readings are the least accurate.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>A basic digital thermometer can take a rectal reading, the most accurate kind, for a few dollars. Forehead thermometers cost more. They work at any age, but they're less accurate than a rectal reading.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>None. Never use an old mercury thermometer.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Walmart</td><td>Equate digital thermometer</td><td class="num">$5.74</td><td class="num">$5.74 each</td></tr>
              <tr><td>Amazon</td><td>Vicks SpeedRead digital thermometer</td><td class="num">$9.89</td><td class="num">$9.89 each</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="digital-thermometer" data-name="Digital thermometer">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="oral-dosing-syringe-10-ml">
      <button class="face" type="button" aria-expanded="false" aria-controls="oral-dosing-syringe-10-ml-back">
        <span class="title">Oral dosing syringe (10 mL)</span><span class="also"><span class="brand">Brand name: Ezy Dose</span> <span class="use">Measures and gives liquid medicine.</span></span>
        <span class="foot"><span class="stat">From $5.00</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="oral-dosing-syringe-10-ml-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>Measuring and giving liquid medicine.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>It's easier to give the right amount with a syringe than with a kitchen teaspoon or tablespoon.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>None from the syringe itself. Match the mL marks to the dose on the medicine's label.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Amazon</td><td>Ezy Dose 10 mL oral syringe</td><td class="num">$5.00</td><td class="num">$5.00</td></tr>
            </tbody></table></div>
          <p class="pnote">Walmart's site lists this only from outside sellers.</p>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="oral-dosing-syringe-10-ml" data-name="Oral dosing syringe (10 mL)">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card" id="naloxone-nasal-spray-4-mg">
      <button class="face" type="button" aria-expanded="false" aria-controls="naloxone-nasal-spray-4-mg-back">
        <span class="title">Naloxone nasal spray (4 mg)</span><span class="also"><span class="brand">Brand name: Narcan</span> <span class="use">Reverses an opioid overdose in an emergency.</span></span>
        <span class="foot"><span class="stat">From $29.99</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="naloxone-nasal-spray-4-mg-back" hidden>
        <div class="part"><span class="label">What it's for</span>
          <ul><li>An emergency medicine that quickly reverses an opioid overdose. Worth keeping if anyone in or visiting your home takes opioid pain medicine, and if you have teens: fake pills sold as pain or anxiety medicine often contain fentanyl.</li><li>Give it, then call 911. A second dose may be needed.</li></ul></div>
        <div class="part"><span class="label">Why this one</span>
          <ul><li>Generic naloxone has the same active ingredient and strength as Narcan and costs less.</li><li>It won't harm someone who isn't having an opioid overdose, so you can give it if you're unsure.</li></ul></div>
        <div class="part"><span class="label">Side effects to look out for</span>
          <ul><li>In someone who uses opioids regularly, it can bring on sudden withdrawal: body aches, diarrhea, fever, sweating and vomiting.</li></ul></div>
        <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>None. The label lists no medicine interactions.</li><li>Some opioids, such as buprenorphine, may need more than one dose to reverse.</li></ul></div>
        <details><summary>Prices</summary>
          <div class="prices"><table>
            <thead><tr><th>Store</th><th>Product</th><th class="num">Price</th><th class="num">Per unit</th></tr></thead>
            <tbody>
              <tr><td>Walmart</td><td>NARCAN 4 mg, 2 doses</td><td class="num">$34.97</td><td class="num">$17.49 per dose</td></tr>
              <tr><td>Amazon</td><td>Padagis generic naloxone 4 mg, 2 doses</td><td class="num">$29.99</td><td class="num">$15.00 per dose</td></tr>
              <tr><td>Amazon</td><td>NARCAN 4 mg, 2 doses</td><td class="num">$34.97</td><td class="num">$17.49 per dose</td></tr>
            </tbody></table></div>
        </details>
      </div>
      <div class="actions"><button class="share" type="button" data-id="naloxone-nasal-spray-4-mg" data-name="Naloxone nasal spray (4 mg)">Share</button><span class="sharenote" role="status"></span></div>
    </article>
    </div>

    <p class="dated">Prices were checked on each store's website on November 30, 2026, and change often.</p>
  </section>

  <section id="out" aria-labelledby="out-h">
    <h2 id="out-h">Not in my cabinet</h2>

    <div class="deck">
    <article class="card stop" id="aspirin">
      <button class="face" type="button" aria-expanded="false" aria-controls="aspirin-back">
        <span class="title">Aspirin</span><span class="also"><span class="brand">Brand name: Bayer</span> <span class="use">Used for fever and pain.</span></span>
        <span class="foot"><span class="stat">Skip it</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="aspirin-back" hidden>
        <div class="part"><span class="label">Why parents reach for it</span>
          <p>It's the familiar fever and pain reliever many of us grew up with.</p></div>
        <div class="part"><span class="label">Why it's counterproductive</span>
          <p>In children and teens, aspirin during a viral illness such as the flu or chickenpox is linked to Reye syndrome, a rare but very serious illness that causes swelling of the liver and brain. Pediatricians say not to give aspirin to children or teenagers. Acetaminophen and ibuprofen both treat fever and pain without that risk.</p></div>
      <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>Other NSAIDs, such as ibuprofen or naproxen (Aleve).</li><li>Blood thinners or steroid medicines, which raise the chance of stomach bleeding.</li><li>Diuretics (water pills), or medicines for gout, diabetes or arthritis. Ask a doctor or pharmacist first.</li><li>Alcohol. For adults, 3 or more drinks a day raises the chance of stomach bleeding.</li></ul></div>
        </div>
      <div class="actions"><button class="share" type="button" data-id="aspirin" data-name="Aspirin">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card stop" id="regular-pepto-bismol">
      <button class="face" type="button" aria-expanded="false" aria-controls="regular-pepto-bismol-back">
        <span class="title">Regular Pepto-Bismol</span><span class="also"><span class="brand">Brand name: Pepto-Bismol</span> <span class="use">Used for an upset stomach and diarrhea.</span></span>
        <span class="foot"><span class="stat">Skip it</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="regular-pepto-bismol-back" hidden>
        <div class="part"><span class="label">Why parents reach for it</span>
          <p>It's a household standby for an upset stomach and diarrhea.</p></div>
        <div class="part"><span class="label">Why it's counterproductive</span>
          <p>Its active ingredient breaks down in the body into salicylate, a chemical relative of aspirin, so it carries the same Reye syndrome concern. Regular Pepto-Bismol is labeled for ages 12 and up, and the label says children and teens who have or are getting over chickenpox or flu-like symptoms shouldn't use it. It can also turn the tongue and stool black for a while, which can be alarming. For a stomach bug, oral rehydration solution treats what matters most.</p></div>
      <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>Aspirin or any other salicylate product.</li><li>Blood thinners, or medicines for diabetes, gout or arthritis. Ask a doctor or pharmacist first.</li></ul></div>
        </div>
      <div class="actions"><button class="share" type="button" data-id="regular-pepto-bismol" data-name="Regular Pepto-Bismol">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card stop" id="cough-and-cold-syrup">
      <button class="face" type="button" aria-expanded="false" aria-controls="cough-and-cold-syrup-back">
        <span class="title">Cough and cold syrup</span><span class="also"><span class="brand">Brand names: Robitussin or Delsym</span> <span class="use">Used for coughs and cold symptoms.</span></span>
        <span class="foot"><span class="stat">Skip it</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="cough-and-cold-syrup-back" hidden>
        <div class="part"><span class="label">Why parents reach for it</span>
          <p>A cough keeps everyone up at night, and a syrup feels like doing something.</p></div>
        <div class="part"><span class="label">Why it's counterproductive</span>
          <p>Pediatricians don't recommend cough and cold medicines for children under 4, and only on a doctor's advice for ages 4 to 6, because they can cause serious harm to young children. Many also contain acetaminophen, which makes an accidental double dose easy. Safer options: honey (2 to 5 mL for children 1 and older, never under 1 because of the risk of infant botulism), saline, suction, fluids, a humidifier, and a mentholated rub for children 2 and older.</p></div>
      <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>For syrups with dextromethorphan (often marked DM): MAOIs, a type of prescription medicine for depression, other psychiatric or emotional conditions, or Parkinson's disease. This includes the 2 weeks after stopping one.</li><li>Any other cough or cold product, since many share the same ingredients.</li></ul></div>
        </div>
      <div class="actions"><button class="share" type="button" data-id="cough-and-cold-syrup" data-name="Cough and cold syrup">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card stop" id="anti-diarrheal-medicine">
      <button class="face" type="button" aria-expanded="false" aria-controls="anti-diarrheal-medicine-back">
        <span class="title">Anti-diarrheal medicine</span><span class="also"><span class="brand">Brand name: Imodium</span> <span class="use">Used to slow diarrhea.</span></span>
        <span class="foot"><span class="stat">Skip it</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="anti-diarrheal-medicine-back" hidden>
        <div class="part"><span class="label">Why parents reach for it</span>
          <p>Diarrhea is messy and exhausting, and parents want it to stop fast.</p></div>
        <div class="part"><span class="label">Why it's counterproductive</span>
          <p>Loperamide shouldn't be given to children under 2 because of the risk of serious breathing and heart problems, and too much can cause serious heart rhythm problems at any age. Ask your pediatrician before giving it to an older child. The real danger with diarrhea is dehydration, and oral rehydration solution treats that.</p></div>
      <div class="part mix"><span class="label">Do not mix with</span>
          <ul><li>Prescription medicines. Ask a doctor or pharmacist first, especially for medicines that affect heart rhythm, such as amiodarone, haloperidol, methadone or sotalol.</li></ul></div>
        </div>
      <div class="actions"><button class="share" type="button" data-id="anti-diarrheal-medicine" data-name="Anti-diarrheal medicine">Share</button><span class="sharenote" role="status"></span></div>
    </article>

    <article class="card stop" id="syrup-of-ipecac">
      <button class="face" type="button" aria-expanded="false" aria-controls="syrup-of-ipecac-back">
        <span class="title">Syrup of ipecac</span><span class="also"><span class="brand">Brand name: none, it's no longer made</span> <span class="use">Was used to make a child vomit after swallowing a poison.</span></span>
        <span class="foot"><span class="stat">Skip it</span><span class="hint" aria-hidden="true">Tap to open</span></span>
      </button>
      <div class="back" id="syrup-of-ipecac-back" hidden>
        <div class="part"><span class="label">Why parents reach for it</span>
          <p>Older generations kept it to make a child throw up after swallowing something poisonous.</p></div>
        <div class="part"><span class="label">Why it's counterproductive</span>
          <p>There's no evidence it improves outcomes, and making a child vomit can be unsafe with some poisons. The American Academy of Pediatrics has said since 2003 that it shouldn't be used at home, and it's no longer made. If your child swallows something, call Poison Help at <span class="call">1-800-222-1222</span>.</p></div>
      </div>
      <div class="actions"><button class="share" type="button" data-id="syrup-of-ipecac" data-name="Syrup of ipecac">Share</button><span class="sharenote" role="status"></span></div>
    </article>
    </div>
  </section>

  <section id="sources" class="sources" aria-labelledby="src-h">
    <h2 id="src-h">Sources</h2>
    <ul>
      <li><a href="https://doi.org/10.1542/peds.2010-3852">Sullivan JE, Farrar HC; American Academy of Pediatrics. Fever and antipyretic use in children. Pediatrics. March 2011. PMID 21357332</a></li>
      <li><a href="https://doi.org/10.1542/peds.112.5.1182">American Academy of Pediatrics Committee on Injury, Violence, and Poison Prevention. Poison treatment in the home. Pediatrics. November 2003. PMID 14595067</a></li>
      <li><a href="https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/When-to-Call-the-Pediatrician.aspx">AAP, HealthyChildren.org: Fever, when to call the pediatrician (updated December 2, 2022)</a></li>
      <li><a href="https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/How-to-Take-a-Childs-Temperature.aspx">AAP, HealthyChildren.org: How to take your child's temperature (updated April 17, 2024)</a></li>
      <li><a href="https://www.healthychildren.org/English/safety-prevention/at-home/medication-safety/Pages/Acetaminophen-for-Fever-and-Pain.aspx">AAP, HealthyChildren.org: Acetaminophen dosing tables for fever and pain in children (updated January 30, 2026)</a></li>
      <li><a href="https://www.healthychildren.org/English/safety-prevention/at-home/medication-safety/Pages/Ibuprofen-for-Fever-and-Pain.aspx">AAP, HealthyChildren.org: Ibuprofen dosing table for fever and pain (updated September 19, 2024)</a></li>
      <li><a href="https://www.healthychildren.org/English/ages-stages/baby/diapers-clothing/Pages/diaper-rash.aspx">AAP, HealthyChildren.org: Common diaper rashes and treatments (updated December 18, 2024)</a></li>
      <li><a href="https://www.healthychildren.org/English/health-issues/conditions/chest-lungs/Pages/Coughs-and-Colds-Medicines-or-Home-Remedies.aspx">AAP, HealthyChildren.org: Coughs and colds, medicines or home remedies? (updated December 2, 2022)</a></li>
      <li><a href="https://www.healthychildren.org/English/health-issues/conditions/abdominal/Pages/Reye-Syndrome.aspx">AAP, HealthyChildren.org: Reye syndrome (updated December 17, 2025)</a></li>
      <li><a href="https://static.abbottnutrition.com/cms-prod/abbottnutrition-2016.com/img/Pedialyte-Classic.pdf">Abbott: Pedialyte Classic product label (updated April 16, 2025)</a></li>
      <li><a href="https://www.aad.org/public/everyday-care/injured-skin/burns/wound-care-minimize-scars">American Academy of Dermatology: Minimize a scar: proper wound care tips from dermatologists (updated July 2, 2025)</a></li>
      <li><a href="https://www.aad.org/public/everyday-care/injured-skin/burns/treat-minor-cuts">American Academy of Dermatology: How to treat minor cuts (updated February 11, 2022)</a></li>
      <li>DailyMed (National Library of Medicine) Drug Facts labels: <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bb6533e5-e6a9-488c-b8ab-a6a06e87ede9">Tylenol Extra Strength caplets (updated February 18, 2025)</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=333f6231-3778-4c1f-9558-2afddca22c86">Children's Tylenol (November 7, 2024)</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a665e64-9f30-be37-4a83-38789f1f1e89">Advil (November 3, 2026)</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=152189e5-391c-42d3-a03b-c8364e2de6bf">Children's Motrin (November 8, 2024)</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b165db38-b302-4220-8627-77cb07bb078c">Zyrtec Allergy (October 10, 2025)</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee8695ac-1293-4e43-ac7c-a64e21a0ca0a">Children's Zyrtec Allergy (January 19, 2026)</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d69ce3d4-7ca4-4fe3-b49e-6655e48d6963">MiraLAX (May 4, 2026)</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bb3d1a3e-4c0c-4694-9c05-80152dd9bd1c">Cortizone-10 (October 20, 2025)</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=59728810-4ea9-45a1-b945-5a54199e01f3">Desitin Maximum Strength (November 14, 2024)</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a0ebc83d-2892-40de-bc0a-775ce90b30db">Narcan (August 17, 2026)</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=075b103e-0bb4-4b7a-ac0e-5645bcbd0a07">Bayer Low Dose aspirin (December 4, 2025)</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=67006e82-870d-8d63-e053-2991aa0a02d1">Pepto-Bismol (October 6, 2026)</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e3e1d126-76c2-4776-8ce0-449625b7e6ba">Delsym (September 9, 2026)</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01da76d0-1979-4c45-9d39-c72ae4e4ffe2">Imodium A-D (September 23, 2025)</a>. Narcan prescribing information: <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=724df050-5332-4d0a-9a5f-17bf08a547e1">DailyMed (December 5, 2025)</a></li>
      <li>Singh N, et al. Efficacy of hypertonic saline nasal irrigation in allergic rhinitis: a systematic review and meta-analysis. Allergologia et Immunopathologia. 2025 (online September 1, 2025). PMID 40923434. <a href="https://doi.org/10.15586/aei.v53i5.1409">Read it</a></li>
      <li>Esmaeel SE, et al. Efficacy and safety of nasal saline irrigation for allergic rhinitis in children and adolescents: a systematic review and meta-analysis with GRADE assessment. International Journal of Pediatric Otorhinolaryngology. September 2026 (online August 10, 2026). PMID 42579992. <a href="https://doi.org/10.1016/j.ijporl.2026.112973">Read it</a></li>
      <li>Also used, without links here: AAP (HealthyChildren.org) on nasal suctioning. U.S. Food and Drug Administration: generic drug facts and the 2023 approval of over-the-counter naloxone. CDC: naloxone. MedlinePlus (National Library of Medicine): acetaminophen, ibuprofen, loperamide and dextromethorphan. Ohio State University Wexner Medical Center: wound cleaning. Cleveland Clinic: nasal sprays. Cincinnati Children's: nasal suctioning. Merck Manual: oral rehydration. University of Michigan Health: rehydration in children. Poison Control (poison.org) and American Family Physician: ipecac and bismuth subsalicylate. Mayo Clinic: Reye syndrome.</li>
    </ul>
  </section>
`;
