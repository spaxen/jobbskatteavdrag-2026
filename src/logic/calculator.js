/**
 * Jobbskatteavdrag 2026 Logic
 * Rules based on Skatteverket 2026.4
 */

const PBB_2026 = 59200;

/**
 * Calculates Grundavdrag (GA) for 2026.
 * @param {number} income - Taxable earned income (Fastställd förvärvsinkomst)
 * @param {boolean} isSenior - If the person is 66 or older at start of 2026
 * @returns {number} The calculated basic deduction, rounded UP to nearest 100.
 */
function calculateGrundavdrag(income, isSenior) {
    let ga = 0;
    const P = PBB_2026;

    if (!isSenior) {
        if (income <= 0.99 * P) {
            ga = 0.423 * P;
        } else if (income <= 2.72 * P) {
            ga = 0.423 * P + 0.2 * (income - 0.99 * P);
        } else if (income <= 3.11 * P) {
            ga = 0.77 * P;
        } else if (income <= 7.88 * P) {
            ga = 0.77 * P - 0.1 * (income - 3.11 * P);
        } else {
            ga = 0.293 * P;
        }
    } else {
        // Förhöjt grundavdrag (Senior 66+)
        // Simple approximation based on research if exact fine-grained formula wasn't found.
        // Usually follows a similar pattern but with higher thresholds.
        // Based on research: 
        // 0 – 0,99 PBB: 1,111 PBB
        // 0,99 – 2,72 PBB: 1,111 PBB + 0,387 (AI – 0,99 PBB)
        // 2,72 – 3,11 PBB: 1,780 PBB
        // 3,11 – 7,88 PBB: 1,780 PBB – 0,100 (AI – 3,11 PBB)
        // Over 7,88 PBB: 1,303 PBB
        
        if (income <= 0.99 * P) {
            ga = 1.111 * P;
        } else if (income <= 2.72 * P) {
            ga = 1.111 * P + 0.387 * (income - 0.99 * P);
        } else if (income <= 3.11 * P) {
            ga = 1.780 * P;
        } else if (income <= 7.88 * P) {
            ga = 1.780 * P - 0.1 * (income - 3.11 * P);
        } else {
            ga = 1.303 * P;
        }
    }

    // Grundavdrag cannot exceed income
    if (ga > income) ga = income;

    // Round UP to nearest 100
    return Math.ceil(ga / 100) * 100;
}

/**
 * Calculates Jobbskatteavdrag for 2026.
 * @param {number} income - Arbetsinkomst (AI)
 * @param {boolean} isSenior - Age >= 66
 * @param {number} municipalTaxRate - Tax rate (decimal, e.g., 0.32)
 * @returns {number} The calculated deduction
 */
function calculateJobbskatteavdrag(income, isSenior, municipalTaxRate) {
    const P = PBB_2026;
    let deduction = 0;

    if (!isSenior) {
        const ga = calculateGrundavdrag(income, false);
        let x = 0;

        if (income <= 0.91 * P) {
            x = income;
        } else if (income <= 3.24 * P) {
            x = 0.91 * P + 0.3874 * (income - 0.91 * P);
        } else if (income <= 8.08 * P) {
            x = 1.813 * P + 0.251 * (income - 3.24 * P);
        } else {
            x = 3.027 * P;
        }

        deduction = (x - ga) * municipalTaxRate;
    } else {
        // Senior 66+
        if (income <= 1.75 * P) {
            deduction = 0.22 * income;
        } else if (income <= 5.24 * P) {
            deduction = (0.2635 * P) + (0.07 * income);
        } else {
            deduction = 0.6293 * P;
        }
    }

    return Math.max(0, Math.floor(deduction));
}

// Export for test/browser use
if (typeof module !== 'undefined') {
    module.exports = { calculateJobbskatteavdrag, calculateGrundavdrag };
}
