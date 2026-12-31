/* Auto-generated step explanations (1-to-1 aligned with Learn Detailed) */
window.STEP_EXPLAIN = {
  "maths1_m2_q10": [
    {
      "step": 1,
      "why": "The directional derivative measures how fast φ changes along a path. Its first ingredient is the gradient ∇φ = (∂φ/∂x)î + (∂φ/∂y)ĵ + (∂φ/∂z)k̂.",
      "how": "Differentiate φ = x²yz³ one variable at a time while freezing the other two: φx = 2xyz³, φy = x²z³, φz = 3x²yz².",
      "trap": "Do not use the product rule across x, y, and z. When differentiating with respect to x, treat yz³ as a plain constant.",
      "check": "Each partial derivative keeps the same total degree (5) as φx/φy/φz after subtracting 1 from that variable’s power."
    },
    {
      "step": 2,
      "why": "We need the gradient vector specifically at the given point P(1, 1, 1), not a general formula.",
      "how": "Substitute x = 1, y = 1, z = 1 into each partial derivative: φx = 2(1)(1)(1³) = 2, φy = 1²(1³) = 1, φz = 3(1²)(1)(1²) = 3, giving ∇φ = 2î + ĵ + 3k̂.",
      "trap": "Evaluate at the point BEFORE taking the dot product, otherwise the algebra gets unnecessarily messy.",
      "check": "At (1,1,1) every power of 1 equals 1, so the numbers are simply the coefficients 2, 1, and 3."
    },
    {
      "step": 3,
      "why": "The direction vector a = î + ĵ + 2k̂ must be turned into a unit vector â = a / |a| so its length does not artificially stretch the answer.",
      "how": "Compute |a| = √(1² + 1² + 2²) = √(1 + 1 + 4) = √6.",
      "trap": "Never forget to divide by |a|. Using the raw vector a gives a directional derivative scaled by √6.",
      "check": "Check |â|² = 1/6 + 1/6 + 4/6 = 6/6 = 1."
    },
    {
      "step": 4,
      "why": "The dot product ∇φ · a projects the gradient onto the direction of a.",
      "how": "Multiply matching î, ĵ, k̂ components and add them together: (2)(1) + (1)(1) + (3)(2) = 2 + 1 + 6 = 9.",
      "trap": "Do not keep î, ĵ, k̂ in the result — a dot product always gives a single number (scalar).",
      "check": "Recheck each product: 2×1 = 2, 1×1 = 1, 3×2 = 6; sum = 9."
    },
    {
      "step": 5,
      "why": "Dividing by |a| completes Dₐφ = (∇φ · a) / |a| and gives the exact rate of change per unit step.",
      "how": "Compute 9 / √6, then rationalize the denominator by multiplying top and bottom by √6: (9√6) / 6 = 3√6 / 2.",
      "trap": "Do not leave √6 in the denominator if your exam prefers simplified rationalized form.",
      "check": "Square both forms: 9² / 6 = 81/6 = 27/2, and (3√6 / 2)² = 54/4 = 27/2. Matches!"
    }
  ],
  "maths1_m2_q10_v1": [
    {
      "step": 1,
      "title": "Differentiate phi term-by-term for phi_x, phi_y, phi_z",
      "why": "Gives the symbolic gradient before substituting the point.",
      "how": "phi_x = 2xyz + 4z^2; phi_y = x^2 z (since 4xz^2 has no y); phi_z = x^2 y + 8xz.",
      "trap": "Do not accidentally keep 4xz^2 when differentiating w.r.t. y — its derivative w.r.t. y is 0.",
      "check": "d/dz(4xz^2) = 8xz."
    },
    {
      "step": 2,
      "title": "Substitute (1, -2, -1) carefully with signs",
      "why": "Evaluates nabla(phi) at the exact point.",
      "how": "phi_x = 2(1)(-2)(-1) + 4(-1)^2 = 4 + 4 = 8; phi_y = (1)(-1) = -1; phi_z = (1)(-2) + 8(1)(-1) = -2 - 8 = -10 -> nabla(phi) = 8i - j - 10k.",
      "trap": "(-2)(-1) = +2 and (-1)^2 = +1; watch double negatives!",
      "check": "4 + 4 = 8; -2 - 8 = -10."
    },
    {
      "step": 3,
      "title": "Normalize a = 2i - j - 2k and take dot product",
      "why": "Divides by |a| and projects nabla(phi) along a_hat.",
      "how": "|a| = sqrt(4 + 1 + 4) = sqrt(9) = 3. Dot product = [8(2) + (-1)(-1) + (-10)(-2)] / 3 = (16 + 1 + 20) / 3 = 37/3.",
      "trap": "(-10)(-2) = +20, NOT -20.",
      "check": "16 + 1 + 20 = 37 -> 37/3."
    }
  ],
  "maths1_m2_q10_v2": [
    {
      "step": 1,
      "title": "Find partial derivatives phi_x, phi_y, phi_z",
      "why": "Prepares the gradient vector formula.",
      "how": "phi_x = 4z^3 - 6xy^2 z; phi_y = -6x^2 y z; phi_z = 12xz^2 - 3x^2 y^2.",
      "trap": "In phi_y, 4xz^3 has no y so it vanishes completely.",
      "check": "d/dx(-3x^2 y^2 z) = -6xy^2 z."
    },
    {
      "step": 2,
      "title": "Plug in (2, -1, 2) to get nabla(phi)",
      "why": "Evaluates the gradient vector at (2, -1, 2).",
      "how": "phi_x = 4(8) - 6(2)(1)(2) = 32 - 24 = 8; phi_y = -6(4)(-1)(2) = +48; phi_z = 12(2)(4) - 3(4)(1) = 96 - 12 = 84 -> nabla(phi) = 8i + 48j + 84k.",
      "trap": "(-1)^2 = +1 in phi_x and phi_z, whereas single y = -1 flips phi_y to +48.",
      "check": "32-24=8, 96-12=84."
    },
    {
      "step": 3,
      "title": "Normalize a = 2i - 3j + 6k and compute nabla(phi) . a_hat",
      "why": "Divides by |a| = 7 and computes final directional derivative.",
      "how": "|a| = sqrt(4 + 9 + 36) = sqrt(49) = 7. Dot = [8(2) + 48(-3) + 84(6)] / 7 = (16 - 144 + 504) / 7 = 376/7.",
      "trap": "Notice 48 * (-3) = -144 is negative.",
      "check": "504 + 16 = 520; 520 - 144 = 376 -> 376/7."
    }
  ],
  "maths1_m2_q5": [
    {
      "step": 1,
      "why": "The gradient ∇φ is normal (perpendicular) to a level surface φ(x, y, z) = 0, so both surfaces must be written with 0 on the right-hand side.",
      "how": "Move all terms to the left: φ₁ = x² + y² − z² − 4 and φ₂ = x² + y² − z − 13. Notice the sign of z in the second surface flips to −z when moved across.",
      "trap": "A sign error when rewriting the surface as φ = 0 reverses the normal vector and changes the angle to its supplement (180° − θ).",
      "check": "Plug (2, 1, 2) into both: 4+1−4−4 = −3 (printing-mistake surface noted in bank) and 4+1−2−13 = −10; keep φ₁ and φ₂ consistent as given."
    },
    {
      "step": 2,
      "why": "Differentiating gives the normal direction at any point; plugging in (2, 1, 2) gives the exact normal vectors n₁ and n₂ there.",
      "how": "∇φ₁ = 2xî + 2yĵ − 2zk̂ → at (2,1,2): n₁ = 4î + 2ĵ − 4k̂. ∇φ₂ = 2xî + 2yĵ − k̂ → at (2,1,2): n₂ = 4î + 2ĵ − k̂.",
      "trap": "Remember ∂(−z)/∂z = −1, NOT 0 and NOT +1.",
      "check": "Double-check each term at x=2, y=1, z=2: 2x=4, 2y=2, −2z=−4."
    },
    {
      "step": 3,
      "why": "The cosine formula cos θ = (n₁ · n₂) / (|n₁| |n₂|) needs the dot product of the two normals in the numerator.",
      "how": "Multiply matching components and add: (4)(4) + (2)(2) + (−4)(−1) = 16 + 4 + 4 = 24.",
      "trap": "Two negatives make a positive: (−4)(−1) = +4, NOT −4.",
      "check": "Sum check: 16 + 4 = 20, 20 + 4 = 24."
    },
    {
      "step": 4,
      "why": "We divide by the lengths |n₁| and |n₂| to isolate cos θ from the dot product.",
      "how": "|n₁| = √(4² + 2² + (−4)²) = √(16 + 4 + 16) = √36 = 6. |n₂| = √(4² + 2² + (−1)²) = √(16 + 4 + 1) = √21.",
      "trap": "Square negative components inside parentheses: (−4)² = +16, (−1)² = +1.",
      "check": "Verify under each square root: 16+4+16 = 36 = 6² and 16+4+1 = 21."
    },
    {
      "step": 5,
      "why": "Putting the dot product and magnitudes into cos θ gives the angle between the surfaces.",
      "how": "cos θ = 24 / (6√21) = 4 / √21, so θ = cos⁻¹(4 / √21) ≈ 29.21°.",
      "trap": "Keep your calculator in DEGREE mode when computing cos⁻¹(4 / √21).",
      "check": "Check 0 < 4/√21 ≈ 0.8729 < 1, so cos⁻¹ gives a valid acute angle around 29°."
    }
  ],
  "maths1_m2_q5_v1": [
    {
      "step": 1,
      "title": "Write phi_1 and phi_2 and find gradients",
      "why": "Normal vectors come from nabla(phi_1) and nabla(phi_2).",
      "how": "phi_1 = x^2 + y^2 + z^2 - 9 -> nabla(phi_1) = 2xi + 2yj + 2zk. phi_2 = x^2 + y^2 - z - 3 -> nabla(phi_2) = 2xi + 2yj - k.",
      "trap": "Here phi_1 has +z^2 (sphere), so k-component is +2z.",
      "check": "Differentiate each term cleanly."
    },
    {
      "step": 2,
      "title": "Evaluate n_1, n_2 at (2, -1, 2) and find magnitudes",
      "why": "Turns symbolic gradients into numbers.",
      "how": "n_1 = 4i - 2j + 4k (|n_1| = sqrt(36) = 6); n_2 = 4i - 2j - k (|n_2| = sqrt(21)).",
      "trap": "2(-1) = -2 for both j-components.",
      "check": "16 + 4 + 16 = 36; 16 + 4 + 1 = 21."
    },
    {
      "step": 3,
      "title": "Compute n_1 . n_2 and theta",
      "why": "Applies the cosine angle formula.",
      "how": "n_1 . n_2 = 16 + 4 - 4 = 16. cos(theta) = 16 / (6*sqrt(21)) = 8 / (3*sqrt(21)) -> theta = cos^-1(8 / (3*sqrt(21))) ~= 54.41 deg.",
      "trap": "Here (+4)(-1) = -4, so 16 + 4 - 4 = 16.",
      "check": "Simplify 16/6 = 8/3."
    }
  ],
  "maths1_m2_q28": [
    {
      "step": 1,
      "why": "To prove a curvilinear system is orthogonal, we start from its Cartesian transformation and compute the tangent vectors ∂r/∂uᵢ and their lengths (scale factors hᵢ).",
      "how": "Write r = ρ cos φ î + ρ sin φ ĵ + z k̂. Differentiate with respect to ρ, φ, and z to get ∂r/∂ρ, ∂r/∂φ, ∂r/∂z, then take magnitudes to get h₁ = 1, h₂ = ρ, h₃ = 1.",
      "trap": "When differentiating ρ cos φ with respect to φ, ρ is constant and d/dφ(cos φ) = −sin φ — do not drop the minus sign.",
      "check": "Check h₂ = √((−ρ sin φ)² + (ρ cos φ)²) = √(ρ²(sin²φ + cos²φ)) = ρ."
    },
    {
      "step": 2,
      "why": "Orthogonality is verified on the normalized unit basis vectors êᵢ = (1/hᵢ)(∂r/∂uᵢ).",
      "how": "Divide each tangent vector by its scale factor: ê_ρ = cos φ î + sin φ ĵ, ê_φ = −sin φ î + cos φ ĵ, ê_z = k̂.",
      "trap": "Do not forget to divide ∂r/∂φ by h₂ = ρ; otherwise ê_φ is not a unit vector.",
      "check": "Each unit vector has length 1: cos²φ + sin²φ = 1 for ê_ρ and ê_φ, and 1 for ê_z."
    },
    {
      "step": 3,
      "why": "Three vectors are mutually orthogonal if and only if every distinct pair has dot product equal to 0.",
      "how": "Check all 3 pairs: ê_ρ · ê_φ = −cos φ sin φ + sin φ cos φ = 0; ê_φ · ê_z = 0; ê_z · ê_ρ = 0. All three vanish, so the cylindrical system is orthogonal.",
      "trap": "You MUST show all 3 pairwise dot products explicitly for full marks — showing only one pair loses credit.",
      "check": "Since ê_z = k̂ has 0 in î and ĵ while ê_ρ and ê_φ have 0 in k̂, the last two dot products are immediately 0."
    }
  ],
  "maths1_m2_q28_spherical": [
    {
      "step": 1,
      "title": "Write position vector r in spherical coordinates (r, theta, phi)",
      "why": "Starting point for all 3 tangent vectors.",
      "how": "r = r*sin(theta)cos(phi) i + r*sin(theta)sin(phi) j + r*cos(theta) k.",
      "trap": "z has cos(theta); x and y both start with r*sin(theta).",
      "check": "x^2 + y^2 + z^2 = r^2*sin^2(theta) + r^2*cos^2(theta) = r^2."
    },
    {
      "step": 2,
      "title": "Compute all 3 partial derivatives explicitly",
      "why": "Examiners deduct 2–3 marks if you skip writing dr/dr, dr/d(theta), dr/d(phi).",
      "how": "dr/dr = sin(theta)cos(phi) i + sin(theta)sin(phi) j + cos(theta) k; dr/d(theta) = r*cos(theta)cos(phi) i + r*cos(theta)sin(phi) j - r*sin(theta) k; dr/d(phi) = -r*sin(theta)sin(phi) i + r*sin(theta)cos(phi) j.",
      "trap": "In dr/d(theta), d/d(theta)(cos theta) = -sin(theta) (minus sign on k!).",
      "check": "dr/d(phi) has 0 k-component because z = r*cos(theta) has no phi."
    },
    {
      "step": 3,
      "title": "Compute scale factors (1, r, r sin theta) and unit vectors",
      "why": "Dividing each tangent vector by its length gives e_r, e_theta, e_phi.",
      "how": "h_r = 1, h_theta = r, h_phi = r*sin(theta). Divide each partial derivative by its h to get e_r, e_theta, and e_phi = -sin(phi) i + cos(phi) j.",
      "trap": "Factor out sin^2(theta) first when computing h_r and h_theta.",
      "check": "Scale factors are (1, r, r*sin(theta))."
    },
    {
      "step": 4,
      "title": "Expand all three pairwise dot products to 0",
      "why": "Proves e_r, e_theta, e_phi are mutually perpendicular.",
      "how": "e_r . e_theta = sin(theta)cos(theta)(cos^2 phi + sin^2 phi) - cos(theta)sin(theta) = 0; e_theta . e_phi = -cos(theta)sin(phi)cos(phi) + cos(theta)sin(phi)cos(phi) = 0; e_phi . e_r = -sin(theta)sin(phi)cos(phi) + sin(theta)sin(phi)cos(phi) = 0.",
      "trap": "Write the trig cancellation line for every pair — do not just write '= 0'.",
      "check": "All 3 dot products = 0 -> spherical polar system is orthogonal."
    }
  ],
  "maths1_m2_q21": [
    {
      "step": 1,
      "why": "A vector field F is solenoidal if its divergence ∇·F = ∂F₁/∂x + ∂F₂/∂y + ∂F₃/∂z equals 0 everywhere it is defined.",
      "how": "Separate F₁ = x/(x²+y²), F₂ = y/(x²+y²), F₃ = 0. Apply the quotient rule (vu′ − uv′)/v²: ∂F₁/∂x = (y²−x²)/(x²+y²)² and ∂F₂/∂y = (x²−y²)/(x²+y²)². Adding them gives (y²−x²+x²−y²)/(x²+y²)² = 0.",
      "trap": "Keep the same denominator (x²+y²)² and watch the signs: for ∂F₁/∂x, v·u′ − u·v′ = (x²+y²)(1) − x(2x) = y² − x².",
      "check": "The numerators are exact opposites (y² − x²) and (x² − y²), so their sum is identically 0."
    },
    {
      "step": 2,
      "why": "A vector field is irrotational if its curl ∇×F equals the zero vector 0.",
      "how": "Write the 3×3 determinant [[î,ĵ,k̂],[∂/∂x,∂/∂y,∂/∂z],[F₁,F₂,0]]. Because F₃ = 0 and F₁, F₂ do not depend on z, the entire î and ĵ components vanish immediately.",
      "trap": "Always write the full 3×3 determinant before simplifying so the examiner sees the setup clearly.",
      "check": "Only the k̂ term (∂F₂/∂x − ∂F₁/∂y) remains to be computed."
    },
    {
      "step": 3,
      "why": "We need both cross-partial derivatives ∂F₂/∂x and ∂F₁/∂y to evaluate the k̂ component of the curl.",
      "how": "Use the quotient rule (vu′ − uv′)/v² with u′ = 0 (since y is constant for ∂/∂x and x is constant for ∂/∂y): ∂F₂/∂x = (0 − y·2x)/(x²+y²)² = −2xy/(x²+y²)², and ∂F₁/∂y = (0 − x·2y)/(x²+y²)² = −2xy/(x²+y²)².",
      "trap": "Do NOT miss the minus sign in −uv′! Both derivatives are −2xy/(x²+y²)², not +2xy/(x²+y²)².",
      "check": "Notice F₁ and F₂ are symmetric in x and y, so swapping x and y naturally gives the exact same result −2xy/(x²+y²)²."
    },
    {
      "step": 4,
      "why": "Subtracting the two cross-partials gives the final curl vector.",
      "how": "∇×F = 0î + 0ĵ + [(−2xy − (−2xy))/(x²+y²)²]k̂ = 0. Therefore F is irrotational (and since ∇·F = 0 from Step 1, it is both solenoidal and irrotational).",
      "trap": "Write the final conclusion explicitly: “Since ∇×F = 0, F is irrotational.”",
      "check": "−2xy − (−2xy) = −2xy + 2xy = 0."
    }
  ],
  "maths1_m2_q21_scalar_potential": [
    {
      "step": 1,
      "title": "Set curl F = 0 to solve for a, b, c",
      "why": "An irrotational vector field has every component of nabla x F equal to 0.",
      "how": "i-component: dF_3/dy - dF_2/dz = c - (-1) = c + 1 = 0 -> c = -1. j-component: -(dF_3/dx - dF_1/dz) = -(1 - a) = 0 -> a = 1. k-component: dF_2/dx - dF_1/dy = b - 1 = 0 -> b = 1.",
      "trap": "Watch the double negative in c - (-1) = c + 1 = 0 -> c = -1.",
      "check": "Substitute a=1, b=1, c=-1 back into F: (x+y+z)i + (x+2y-z)j + (x-y+2z)k."
    },
    {
      "step": 2,
      "title": "Integrate F_1 dx, F_2 dy, F_3 dz separately",
      "why": "Since F = nabla(phi), phi_x = F_1, phi_y = F_2, phi_z = F_3.",
      "how": "Integral F_1 dx = x^2/2 + xy + xz; Integral F_2 dy = xy + y^2 - yz; Integral F_3 dz = xz - yz + z^2.",
      "trap": "When integrating w.r.t. x, treat y and z as constants.",
      "check": "Differentiate each integral back w.r.t. its variable to verify."
    },
    {
      "step": 3,
      "title": "Merge unique terms once and add constant + k",
      "why": "Cross-terms like xy, xz, -yz appear in two integrals because they depend on two variables — include each unique term ONLY ONCE.",
      "how": "Collect unique terms: x^2/2 + y^2 + z^2 + xy + xz - yz + k.",
      "trap": "Never double-count xy (do NOT write 2xy) — always verify by taking nabla(phi)!",
      "check": "Check nabla(phi): phi_x = x+y+z, phi_y = 2y+x-z, phi_z = 2z+x-y. Matches F 100%!"
    }
  ],
  "maths1_m5_q18": [
    {
      "step": 1,
      "why": "For a 3×3 matrix, the characteristic equation is λ³ − S₁λ² + S₂λ − |A| = 0. Computing S₁, S₂, and |A| is much faster and less error-prone than expanding det(A − λI) directly.",
      "how": "S₁ = sum of diagonal = 1 + 2 + 3 = 6. S₂ = sum of the three diagonal 2×2 cofactors (cover row i and column i for each i): (2·3 − 1·0) + (1·3 − 2·2) + (1·2 − 0·0) = 6 + (−1) + 2 = 7. |A| = expand Row 1 with + − + signs: 1(6−0) − 0 + 2(0−4) = −2. Equation: λ³ − 6λ² + 7λ + 2 = 0.",
      "trap": "Watch the alternating signs in λ³ − S₁λ² + S₂λ − |A| = 0: minus |A| with |A| = −2 becomes +2.",
      "check": "Check trace = 1 + 2 + 3 = 6 = S₁."
    },
    {
      "step": 2,
      "why": "Cayley–Hamilton says the matrix A satisfies its own characteristic equation, so we need A², A³, and then plug them in.",
      "how": "Compute A² = A·A using row-by-column dot products for all 9 entries (never square entries individually). Result: A² = [[5,0,8],[2,4,5],[8,0,13]].",
      "trap": "A common mistake is squaring each entry of A directly. Always multiply Row i of A by Column j of A.",
      "check": "Quick check entry (1,1): 1·1 + 0·0 + 2·2 = 1 + 0 + 4 = 5."
    },
    {
      "step": 3,
      "why": "Next we need A³ = A²·A to substitute into A³ − 6A² + 7A + 2I.",
      "how": "Multiply each row of A² by each column of A: e.g. entry (1,1) = 5(1) + 0(0) + 8(2) = 21. Result: A³ = [[21,0,34],[12,8,23],[34,0,55]].",
      "trap": "Copy A² accurately before multiplying — a single wrong entry in A² corrupts an entire row of A³.",
      "check": "Quick check entry (3,3): 8(2) + 0(1) + 13(3) = 16 + 0 + 39 = 55."
    },
    {
      "step": 4,
      "why": "This step verifies the Cayley–Hamilton theorem by proving A³ − 6A² + 7A + 2I equals the 3×3 zero matrix.",
      "how": "Check the diagonal entries: (1,1): 21 − 6(5) + 7(1) + 2 = 21 − 30 + 7 + 2 = 0; (2,2): 8 − 6(4) + 7(2) + 2 = 8 − 24 + 14 + 2 = 0; (3,3): 55 − 6(13) + 7(3) + 2 = 55 − 78 + 21 + 2 = 0. All off-diagonal entries also cancel to 0.",
      "trap": "Remember the constant term +2 means +2I (only added to diagonal entries), NOT +2 added to every entry.",
      "check": "All 9 entries equal 0 → Cayley–Hamilton theorem verified!"
    },
    {
      "step": 5,
      "why": "Multiplying the verified equation by A⁻¹ gives A⁻¹ directly in terms of A², A, and I — no row reduction needed.",
      "how": "From A³ − 6A² + 7A + 2I = 0, multiply by A⁻¹ to get A² − 6A + 7I + 2A⁻¹ = 0, so A⁻¹ = −½(A² − 6A + 7I) = [[−3,0,2],[−1,1/2,1/2],[2,0,−1]].",
      "trap": "Be careful with the sign when moving 2A⁻¹ across the equals sign: A⁻¹ = −(1/2)(A² − 6A + 7I).",
      "check": "Sanity check Row 1 of A × Col 1 of A⁻¹: (1)(−3) + (0)(−1) + (2)(2) = −3 + 0 + 4 = 1. Matches I!"
    }
  ],
  "maths1_m5_q12": [
    {
      "step": 1,
      "why": "For any 2×2 matrix, the characteristic equation λ² − (trace)λ + |A| = 0 gives the eigenvalues immediately.",
      "how": "Trace = 1 + 1 = 2; determinant |A| = (1)(1) − (−1)(−1) = 1 − 1 = 0. So the equation is λ² − 2λ = 0.",
      "trap": "Watch the minus sign on the trace term: it is −(trace)λ, not +(trace)λ.",
      "check": "Diagonal sum is 1+1 = 2; off-diagonal product is (−1)(−1) = 1, so |A| = 1 − 1 = 0."
    },
    {
      "step": 2,
      "why": "Factoring the quadratic yields the eigenvalues λ₁ and λ₂ that go on the diagonal of D.",
      "how": "Factor λ² − 2λ = λ(λ − 2) = 0, giving λ₁ = 0 and λ₂ = 2.",
      "trap": "Do NOT forget the λ = 0 root when factoring out λ from λ² − 2λ = 0.",
      "check": "Sum of eigenvalues = 0 + 2 = 2 = trace; product = 0 × 2 = 0 = |A|."
    },
    {
      "step": 3,
      "why": "Each eigenvalue has a corresponding eigenvector X found by solving (A − λI)X = 0.",
      "how": "For λ₁ = 0: x − y = 0 → y = x → X₁ = [1, 1]ᵀ. For λ₂ = 2: −x − y = 0 → y = −x → X₂ = [1, −1]ᵀ.",
      "trap": "Keep your eigenvectors in the same order as their eigenvalues when building P and D.",
      "check": "Verify A·X₁ = [0,0]ᵀ = 0·X₁ and A·X₂ = [2,−2]ᵀ = 2·X₂."
    },
    {
      "step": 4,
      "why": "Putting X₁ and X₂ as columns of P lets us diagonalize A as D = P⁻¹·A·P.",
      "how": "Form P = [[1,1],[1,−1]]. Its determinant is |P| = (1)(−1) − (1)(1) = −2, so swap the diagonal, negate the off-diagonal, and divide by −2: P⁻¹ = (−1/2)[[−1,−1],[−1,1]] = [[1/2,1/2],[1/2,−1/2]]. Then P⁻¹·A·P = [[0,0],[0,2]] = diag(0, 2).",
      "trap": "Do NOT swap the order: D = P⁻¹·A·P has P⁻¹ on the LEFT and P on the RIGHT.",
      "check": "Verify P·P⁻¹ = I₂ and the diagonal of D matches λ₁ = 0, λ₂ = 2."
    },
    {
      "step": 5,
      "why": "Diagonalization makes matrix powers easy because A⁴ = P·D⁴·P⁻¹ only requires raising the diagonal entries to the 4th power.",
      "how": "D⁴ = diag(0⁴, 2⁴) = [[0,0],[0,16]]. Multiply P·D⁴·P⁻¹ (note P is on the LEFT here!): first P·D⁴ = [[0,16],[0,−16]], then multiply by P⁻¹ to get A⁴ = [[8,−8],[−8,8]].",
      "trap": "Do NOT confuse the two formulas: D = P⁻¹·A·P puts P⁻¹ on the left, while A⁴ = P·D⁴·P⁻¹ puts P on the left.",
      "check": "Check directly: A² = [[2,−2],[−2,2]] = 2A, so A⁴ = 4A² = 8A = [[8,−8],[−8,8]]. Exact match!"
    }
  ],
  "maths1_m5_q12_v1": [
    {
      "step": 1,
      "title": "Solve characteristic equation lambda^2 - 5*lambda = 0",
      "why": "Gives the eigenvalues of A.",
      "how": "trace = 1 + 4 = 5, |A| = 4 - 4 = 0 -> lambda(lambda - 5) = 0 -> lambda_1 = 0, lambda_2 = 5.",
      "trap": "Do not miss lambda = 0 when factoring out lambda.",
      "check": "0 + 5 = 5 (trace), 0 * 5 = 0 (det)."
    },
    {
      "step": 2,
      "title": "Find eigenvectors X_1, X_2 and form P, P^-1",
      "why": "Builds the diagonalizing modal matrix P.",
      "how": "For lambda=0: x + 2y = 0 -> X_1 = [2, -1]^T. For lambda=5: -4x + 2y = 0 -> y = 2x -> X_2 = [1, 2]^T. So P = [[2,1],[-1,2]], |P| = 5, P^-1 = (1/5)[[2,-1],[1,2]].",
      "trap": "Check |P| = (2)(2) - (1)(-1) = 4 + 1 = 5 (NOT 3!).",
      "check": "A*X_1 = [0,0]^T; A*X_2 = [5,10]^T = 5*X_2."
    },
    {
      "step": 3,
      "title": "Show D = P^-1 A P = diag(0, 5)",
      "why": "Confirms P diagonalizes A.",
      "how": "A*P = [[0,5],[0,10]]; P^-1*(A*P) = (1/5)[[0,0],[0,25]] = [[0,0],[0,5]].",
      "trap": "Always write out A*P and P^-1*(A*P) on the exam paper.",
      "check": "Diagonal entries are 0 and 5."
    }
  ],
  "maths1_m5_q22": [
    {
      "step": 1,
      "why": "A is a tall 3×2 matrix (more rows than columns), so it is not square and has no ordinary inverse. For a tall full-rank matrix we use the left Moore–Penrose pseudoinverse A⁺ = (Aᵀ·A)⁻¹·Aᵀ.",
      "how": "Flip the rows of A into columns to get the 2×3 transpose Aᵀ = [[1,0,−1],[1,1,1]].",
      "trap": "Use (Aᵀ·A)⁻¹·Aᵀ for tall matrices (rows > cols), NOT Aᵀ·(A·Aᵀ)⁻¹.",
      "check": "Shape check: A is 3×2, so Aᵀ is 2×3."
    },
    {
      "step": 2,
      "why": "Multiplying Aᵀ (2×3) by A (3×2) produces a small, square, symmetric 2×2 matrix that we can easily invert.",
      "how": "Compute all 4 dot products of rows of Aᵀ with columns of A: Aᵀ·A = [[1+0+1, 1+0−1],[1+0−1, 1+1+1]] = [[2,0],[0,3]].",
      "trap": "Watch the minus sign on (−1)(1) = −1 in the off-diagonal entries; it cancels +1 cleanly to 0.",
      "check": "Aᵀ·A is always symmetric — both off-diagonal entries equal 0."
    },
    {
      "step": 3,
      "why": "We need (Aᵀ·A)⁻¹ to plug into A⁺ = (Aᵀ·A)⁻¹·Aᵀ.",
      "how": "Determinant = (2)(3) − 0 = 6. Swap the diagonal entries: adj(Aᵀ·A) = [[3,0],[0,2]], so (Aᵀ·A)⁻¹ = (1/6)[[3,0],[0,2]] = [[1/2,0],[0,1/3]].",
      "trap": "For a diagonal matrix [[a,0],[0,b]], the inverse is simply [[1/a,0],[0,1/b]] — keep the determinant 1/6 outside if multiplying manually.",
      "check": "Multiply [[2,0],[0,3]] × [[1/2,0],[0,1/3]] = [[1,0],[0,1]] = I₂."
    },
    {
      "step": 4,
      "why": "Multiplying (Aᵀ·A)⁻¹ on the left by Aᵀ on the right completes the pseudoinverse A⁺ (shape 2×3).",
      "how": "Multiply [[3,0],[0,2]] by Aᵀ = [[1,0,−1],[1,1,1]] to get [[3,0,−3],[2,2,2]], then divide every entry by 6: A⁺ = [[1/2,0,−1/2],[1/3,1/3,1/3]].",
      "trap": "Do NOT reverse the order — Aᵀ·(Aᵀ·A)⁻¹ does not even match dimensions.",
      "check": "Quick check A⁺·A = I₂: Row 1 × Col 1 = 1/2 + 0 + 1/2 = 1; Row 2 × Col 2 = 1/3 + 1/3 + 1/3 = 1."
    }
  ],
  "maths1_m5_q9_set1": [
    {
      "step": 1,
      "title": "Iteration 1: Compute A * X^(0) and factor out 25",
      "why": "Extracts the first dominant eigenvalue estimate.",
      "how": "A*[1,0,0]^T = [25, 1, 2]^T = 25 * [1, 0.04, 0.08]^T -> lambda^(1) = 25.",
      "trap": "Divide ALL three entries by 25 (1/25 = 0.04, 2/25 = 0.08).",
      "check": "Largest entry of X^(1) is 1."
    },
    {
      "step": 2,
      "title": "Iteration 2: Compute A * X^(1) and factor out 25.2",
      "why": "Refines lambda and X toward the dominant eigenpair.",
      "how": "Row 1: 25(1)+1(0.04)+2(0.08) = 25.20; Row 2: 1+0.12 = 1.12; Row 3: 2-0.32 = 1.68 -> 25.2 * [1, 0.0444, 0.0667]^T.",
      "trap": "Watch -4 * (0.08) = -0.32 in Row 3 (2 - 0.32 = 1.68).",
      "check": "Keep 4 decimal places."
    },
    {
      "step": 3,
      "title": "Iterations 3 & 4: Converge to lambda ~= 25.1826",
      "why": "Shows lambda stabilizing to 2 decimal places (25.18).",
      "how": "Iter 3: A*X^(2) = [25.1778, 1.1332, 1.7332]^T = 25.1778*[1, 0.0450, 0.0688]^T. Iter 4: A*X^(3) = [25.1826, 1.1350, 1.7248]^T = 25.1826*[1, 0.0451, 0.0685]^T.",
      "trap": "Always state both final lambda ~= 25.18 and eigenvector X ~= [1, 0.045, 0.069]^T.",
      "check": "Values oscillate tightly around 25.182."
    }
  ],
  "maths1_m5_q9": [
    {
      "step": 1,
      "why": "Rayleigh’s power method repeatedly multiplies A by the current vector and normalizes by the largest-magnitude entry to pull out the dominant eigenvalue λ and eigenvector X.",
      "how": "Start with X₀ = [1, 1, 1]ᵀ. Multiply A·X₀ row by row: [2−1+0, −1+2−1, 0−1+2]ᵀ = [1, 0, 1]ᵀ. The largest |entry| is 1, so λ₁ = 1 and X₁ = [1, 0, 1]ᵀ.",
      "trap": "Always divide EVERY entry of A·X₀ by the exact same scalar factor (the largest-magnitude entry).",
      "check": "After normalizing, the largest absolute entry of X₁ must equal 1."
    },
    {
      "step": 2,
      "why": "Repeating A·X₁ amplifies the dominant eigenvector direction relative to the smaller modes.",
      "how": "Compute A·X₁ = [2, −2, 2]ᵀ. Factor out the largest magnitude 2 to get λ₂ = 2 and X₂ = [1, −1, 1]ᵀ.",
      "trap": "Keep the sign of each entry exact when dividing: −2 / 2 = −1.",
      "check": "Verify 2 × [1, −1, 1]ᵀ = [2, −2, 2]ᵀ."
    },
    {
      "step": 3,
      "why": "The factor pulled out at each iteration is our running estimate of the dominant eigenvalue λ.",
      "how": "Compute A·X₂ = [3, −4, 3]ᵀ. Pull out +4 (NOT −4, so the eigenvalue estimate stays positive since the matrix is positive definite!) → λ₃ = 4 and X₃ = [0.75, −1, 0.75]ᵀ.",
      "trap": "Factor out +4 rather than −4 so λ₃ = +4 stays positive and matches the true positive dominant eigenvalue 2 + √2 ≈ 3.4142.",
      "check": "Check 4 × [0.75, −1, 0.75]ᵀ = [3, −4, 3]ᵀ."
    },
    {
      "step": 4,
      "why": "Continue iterating until consecutive λ estimates settle close to the same value.",
      "how": "Compute A·X₃ = [2.5, −3.5, 2.5]ᵀ. Factor out +3.5 → λ₄ = 3.5 and X₄ = [2.5/3.5, −1, 2.5/3.5]ᵀ ≈ [0.7143, −1, 0.7143]ᵀ.",
      "trap": "Keep at least 4 decimal places during intermediate steps to avoid rounding drift.",
      "check": "Notice λ went 1 → 2 → 4 → 3.5, closing in on the true value ≈ 3.4142."
    },
    {
      "step": 5,
      "why": "One more iteration brings λ₅ and X₅ very close to the exact dominant eigenpair.",
      "how": "Compute A·X₄ = [2.4286, −3.4286, 2.4286]ᵀ. Factor out +3.4286 → λ₅ ≈ 3.4286 and X₅ ≈ [0.7083, −1, 0.7083]ᵀ.",
      "trap": "Always verify the sign stays positive on the middle entry (−1) when factoring out +3.4286.",
      "check": "Compare with the exact dominant eigenvalue 2 + √2 ≈ 3.4142 and eigenvector [0.7071, −1, 0.7071]ᵀ — already accurate to ~0.4%!"
    }
  ],
  "maths1_m2_q8": [
    {
      "step": 1,
      "title": "Differentiate phi term-by-term for phi_x, phi_y, phi_z",
      "why": "Gives the symbolic gradient before substituting the point.",
      "how": "phi_x = 2xyz + 4z^2; phi_y = x^2 z (since 4xz^2 has no y); phi_z = x^2 y + 8xz.",
      "trap": "Do not accidentally keep 4xz^2 when differentiating w.r.t. y — its derivative w.r.t. y is 0.",
      "check": "d/dz(4xz^2) = 8xz."
    },
    {
      "step": 2,
      "title": "Substitute (1, -2, -1) carefully with signs",
      "why": "Evaluates nabla(phi) at the exact point.",
      "how": "phi_x = 2(1)(-2)(-1) + 4(-1)^2 = 4 + 4 = 8; phi_y = (1)(-1) = -1; phi_z = (1)(-2) + 8(1)(-1) = -2 - 8 = -10 -> nabla(phi) = 8i - j - 10k.",
      "trap": "(-2)(-1) = +2 and (-1)^2 = +1; watch double negatives!",
      "check": "4 + 4 = 8; -2 - 8 = -10."
    },
    {
      "step": 3,
      "title": "Normalize a = 2i - j - 2k and take dot product",
      "why": "Divides by |a| and projects nabla(phi) along a_hat.",
      "how": "|a| = sqrt(4 + 1 + 4) = sqrt(9) = 3. Dot product = [8(2) + (-1)(-1) + (-10)(-2)] / 3 = (16 + 1 + 20) / 3 = 37/3.",
      "trap": "(-10)(-2) = +20, NOT -20.",
      "check": "16 + 1 + 20 = 37 -> 37/3."
    }
  ],
  "maths1_m2_q9": [
    {
      "step": 1,
      "title": "Find partial derivatives phi_x, phi_y, phi_z",
      "why": "Prepares the gradient vector formula.",
      "how": "phi_x = 4z^3 - 6xy^2 z; phi_y = -6x^2 y z; phi_z = 12xz^2 - 3x^2 y^2.",
      "trap": "In phi_y, 4xz^3 has no y so it vanishes completely.",
      "check": "d/dx(-3x^2 y^2 z) = -6xy^2 z."
    },
    {
      "step": 2,
      "title": "Plug in (2, -1, 2) to get nabla(phi)",
      "why": "Evaluates the gradient vector at (2, -1, 2).",
      "how": "phi_x = 4(8) - 6(2)(1)(2) = 32 - 24 = 8; phi_y = -6(4)(-1)(2) = +48; phi_z = 12(2)(4) - 3(4)(1) = 96 - 12 = 84 -> nabla(phi) = 8i + 48j + 84k.",
      "trap": "(-1)^2 = +1 in phi_x and phi_z, whereas single y = -1 flips phi_y to +48.",
      "check": "32-24=8, 96-12=84."
    },
    {
      "step": 3,
      "title": "Normalize a = 2i - 3j + 6k and compute nabla(phi) . a_hat",
      "why": "Divides by |a| = 7 and computes final directional derivative.",
      "how": "|a| = sqrt(4 + 9 + 36) = sqrt(49) = 7. Dot = [8(2) + 48(-3) + 84(6)] / 7 = (16 - 144 + 504) / 7 = 376/7.",
      "trap": "Notice 48 * (-3) = -144 is negative.",
      "check": "504 + 16 = 520; 520 - 144 = 376 -> 376/7."
    }
  ],
  "maths1_m2_q4": [
    {
      "step": 1,
      "title": "Write phi_1 and phi_2 and find gradients",
      "why": "Normal vectors come from nabla(phi_1) and nabla(phi_2).",
      "how": "phi_1 = x^2 + y^2 + z^2 - 9 -> nabla(phi_1) = 2xi + 2yj + 2zk. phi_2 = x^2 + y^2 - z - 3 -> nabla(phi_2) = 2xi + 2yj - k.",
      "trap": "Here phi_1 has +z^2 (sphere), so k-component is +2z.",
      "check": "Differentiate each term cleanly."
    },
    {
      "step": 2,
      "title": "Evaluate n_1, n_2 at (2, -1, 2) and find magnitudes",
      "why": "Turns symbolic gradients into numbers.",
      "how": "n_1 = 4i - 2j + 4k (|n_1| = sqrt(36) = 6); n_2 = 4i - 2j - k (|n_2| = sqrt(21)).",
      "trap": "2(-1) = -2 for both j-components.",
      "check": "16 + 4 + 16 = 36; 16 + 4 + 1 = 21."
    },
    {
      "step": 3,
      "title": "Compute n_1 . n_2 and theta",
      "why": "Applies the cosine angle formula.",
      "how": "n_1 . n_2 = 16 + 4 - 4 = 16. cos(theta) = 16 / (6*sqrt(21)) = 8 / (3*sqrt(21)) -> theta = cos^-1(8 / (3*sqrt(21))) ~= 54.41 deg.",
      "trap": "Here (+4)(-1) = -4, so 16 + 4 - 4 = 16.",
      "check": "Simplify 16/6 = 8/3."
    }
  ],
  "maths1_m2_q29": [
    {
      "step": 1,
      "title": "Write position vector r in spherical coordinates (r, theta, phi)",
      "why": "Starting point for all 3 tangent vectors.",
      "how": "r = r*sin(theta)cos(phi) i + r*sin(theta)sin(phi) j + r*cos(theta) k.",
      "trap": "z has cos(theta); x and y both start with r*sin(theta).",
      "check": "x^2 + y^2 + z^2 = r^2*sin^2(theta) + r^2*cos^2(theta) = r^2."
    },
    {
      "step": 2,
      "title": "Compute all 3 partial derivatives explicitly",
      "why": "Examiners deduct 2–3 marks if you skip writing dr/dr, dr/d(theta), dr/d(phi).",
      "how": "dr/dr = sin(theta)cos(phi) i + sin(theta)sin(phi) j + cos(theta) k; dr/d(theta) = r*cos(theta)cos(phi) i + r*cos(theta)sin(phi) j - r*sin(theta) k; dr/d(phi) = -r*sin(theta)sin(phi) i + r*sin(theta)cos(phi) j.",
      "trap": "In dr/d(theta), d/d(theta)(cos theta) = -sin(theta) (minus sign on k!).",
      "check": "dr/d(phi) has 0 k-component because z = r*cos(theta) has no phi."
    },
    {
      "step": 3,
      "title": "Compute scale factors (1, r, r sin theta) and unit vectors",
      "why": "Dividing each tangent vector by its length gives e_r, e_theta, e_phi.",
      "how": "h_r = 1, h_theta = r, h_phi = r*sin(theta). Divide each partial derivative by its h to get e_r, e_theta, and e_phi = -sin(phi) i + cos(phi) j.",
      "trap": "Factor out sin^2(theta) first when computing h_r and h_theta.",
      "check": "Scale factors are (1, r, r*sin(theta))."
    },
    {
      "step": 4,
      "title": "Expand all three pairwise dot products to 0",
      "why": "Proves e_r, e_theta, e_phi are mutually perpendicular.",
      "how": "e_r . e_theta = sin(theta)cos(theta)(cos^2 phi + sin^2 phi) - cos(theta)sin(theta) = 0; e_theta . e_phi = -cos(theta)sin(phi)cos(phi) + cos(theta)sin(phi)cos(phi) = 0; e_phi . e_r = -sin(theta)sin(phi)cos(phi) + sin(theta)sin(phi)cos(phi) = 0.",
      "trap": "Write the trig cancellation line for every pair — do not just write '= 0'.",
      "check": "All 3 dot products = 0 -> spherical polar system is orthogonal."
    }
  ],
  "maths1_m2_q24": [
    {
      "step": 1,
      "title": "Set curl F = 0 to solve for a, b, c",
      "why": "An irrotational vector field has every component of nabla x F equal to 0.",
      "how": "i-component: dF_3/dy - dF_2/dz = c - (-1) = c + 1 = 0 -> c = -1. j-component: -(dF_3/dx - dF_1/dz) = -(1 - a) = 0 -> a = 1. k-component: dF_2/dx - dF_1/dy = b - 1 = 0 -> b = 1.",
      "trap": "Watch the double negative in c - (-1) = c + 1 = 0 -> c = -1.",
      "check": "Substitute a=1, b=1, c=-1 back into F: (x+y+z)i + (x+2y-z)j + (x-y+2z)k."
    },
    {
      "step": 2,
      "title": "Integrate F_1 dx, F_2 dy, F_3 dz separately",
      "why": "Since F = nabla(phi), phi_x = F_1, phi_y = F_2, phi_z = F_3.",
      "how": "Integral F_1 dx = x^2/2 + xy + xz; Integral F_2 dy = xy + y^2 - yz; Integral F_3 dz = xz - yz + z^2.",
      "trap": "When integrating w.r.t. x, treat y and z as constants.",
      "check": "Differentiate each integral back w.r.t. its variable to verify."
    },
    {
      "step": 3,
      "title": "Merge unique terms once and add constant + k",
      "why": "Cross-terms like xy, xz, -yz appear in two integrals because they depend on two variables — include each unique term ONLY ONCE.",
      "how": "Collect unique terms: x^2/2 + y^2 + z^2 + xy + xz - yz + k.",
      "trap": "Never double-count xy (do NOT write 2xy) — always verify by taking nabla(phi)!",
      "check": "Check nabla(phi): phi_x = x+y+z, phi_y = 2y+x-z, phi_z = 2z+x-y. Matches F 100%!"
    }
  ],
  "maths1_m5_q14b": [
    {
      "step": 1,
      "title": "Solve characteristic equation lambda^2 - 5*lambda = 0",
      "why": "Gives the eigenvalues of A.",
      "how": "trace = 1 + 4 = 5, |A| = 4 - 4 = 0 -> lambda(lambda - 5) = 0 -> lambda_1 = 0, lambda_2 = 5.",
      "trap": "Do not miss lambda = 0 when factoring out lambda.",
      "check": "0 + 5 = 5 (trace), 0 * 5 = 0 (det)."
    },
    {
      "step": 2,
      "title": "Find eigenvectors X_1, X_2 and form P, P^-1",
      "why": "Builds the diagonalizing modal matrix P.",
      "how": "For lambda=0: x + 2y = 0 -> X_1 = [2, -1]^T. For lambda=5: -4x + 2y = 0 -> y = 2x -> X_2 = [1, 2]^T. So P = [[2,1],[-1,2]], |P| = 5, P^-1 = (1/5)[[2,-1],[1,2]].",
      "trap": "Check |P| = (2)(2) - (1)(-1) = 4 + 1 = 5 (NOT 3!).",
      "check": "A*X_1 = [0,0]^T; A*X_2 = [5,10]^T = 5*X_2."
    },
    {
      "step": 3,
      "title": "Show D = P^-1 A P = diag(0, 5)",
      "why": "Confirms P diagonalizes A.",
      "how": "A*P = [[0,5],[0,10]]; P^-1*(A*P) = (1/5)[[0,0],[0,25]] = [[0,0],[0,5]].",
      "trap": "Always write out A*P and P^-1*(A*P) on the exam paper.",
      "check": "Diagonal entries are 0 and 5."
    }
  ],
  "maths1_m5_q7": [
    {
      "step": 1,
      "title": "Iteration 1: Compute A * X^(0) and factor out 25",
      "why": "Extracts the first dominant eigenvalue estimate.",
      "how": "A*[1,0,0]^T = [25, 1, 2]^T = 25 * [1, 0.04, 0.08]^T -> lambda^(1) = 25.",
      "trap": "Divide ALL three entries by 25 (1/25 = 0.04, 2/25 = 0.08).",
      "check": "Largest entry of X^(1) is 1."
    },
    {
      "step": 2,
      "title": "Iteration 2: Compute A * X^(1) and factor out 25.2",
      "why": "Refines lambda and X toward the dominant eigenpair.",
      "how": "Row 1: 25(1)+1(0.04)+2(0.08) = 25.20; Row 2: 1+0.12 = 1.12; Row 3: 2-0.32 = 1.68 -> 25.2 * [1, 0.0444, 0.0667]^T.",
      "trap": "Watch -4 * (0.08) = -0.32 in Row 3 (2 - 0.32 = 1.68).",
      "check": "Keep 4 decimal places."
    },
    {
      "step": 3,
      "title": "Iterations 3 & 4: Converge to lambda ~= 25.1826",
      "why": "Shows lambda stabilizing to 2 decimal places (25.18).",
      "how": "Iter 3: A*X^(2) = [25.1778, 1.1332, 1.7332]^T = 25.1778*[1, 0.0450, 0.0688]^T. Iter 4: A*X^(3) = [25.1826, 1.1350, 1.7248]^T = 25.1826*[1, 0.0451, 0.0685]^T.",
      "trap": "Always state both final lambda ~= 25.18 and eigenvector X ~= [1, 0.045, 0.069]^T.",
      "check": "Values oscillate tightly around 25.182."
    }
  ]
};
