const { calculateJobbskatteavdrag, calculateGrundavdrag } = require('./calculator');

function test() {
    console.log("--- Testing Jobbskatteavdrag 2026 Logic ---");

    // Case 1: Under 66, Income 300,000 kr, Municipal tax 32%
    // AI = 300,000 (Between 3.24 PBB and 8.08 PBB)
    // GA calculation for 300,000 (RI = 300,000, 300,000 is between 3.11 P and 7.88 P)
    // P = 59200
    // GA = 0.77*P - 0.1*(RI - 3.11*P) = 0.77*59200 - 0.1*(300000 - 3.11*59200)
    // GA = 45584 - 0.1*(300000 - 184112) = 45584 - 11588.8 = 33995.2
    // Rounded UP to 100: 34000
    const ga1 = calculateGrundavdrag(300000, false);
    console.log(`GA for 300k (Under 66): ${ga1} (Expected: ~34000)`);

    // JSA calculation for 300,000
    // X = 1.813*P + 0.251*(AI - 3.24*P) = 1.813*59200 + 0.251*(300000 - 191808)
    // X = 107329.6 + 0.251*(108192) = 107329.6 + 27156.192 = 134485.792
    // JSA = (X - GA) * K = (134485.792 - 34000) * 0.32 = 100485.792 * 0.32 = 32155.45
    const jsa1 = calculateJobbskatteavdrag(300000, false, 0.32);
    console.log(`JSA for 300k (Under 66, 32%): ${jsa1} (Expected: ~32155)`);

    // Case 2: 66+, Income 300,000 kr
    // Income between 1.75 P and 5.24 P
    // P = 59200, 1.75*P = 103600, 5.24*P = 310208
    // Deduction = (0.2635 * P) + (7% * AI) = 0.2635*59200 + 0.07*300000
    // Deduction = 15599.2 + 21000 = 36599.2
    const jsa2 = calculateJobbskatteavdrag(300000, true, 0.32);
    console.log(`JSA for 300k (66+): ${jsa2} (Expected: ~36599)`);

    console.log("--- End of Tests ---");
}

test();
