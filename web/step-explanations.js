/* Generated from step_explanations_maths_m2_m5.json (14 questions + portal aliases) */
window.STEP_EXPLAIN = {
  "maths1_m2_q10": [
    {
      "step": 1,
      "title": "Find partial derivatives (phi_x, phi_y, phi_z)",
      "why": "The gradient nabla(phi) needs how fast phi changes along x, y, and z separately.",
      "how": "Differentiate w.r.t. x (freeze y, z^3): 2xyz^3. Differentiate w.r.t. y (freeze x^2, z^3): x^2 z^3. Differentiate w.r.t. z (freeze x^2 y): 3x^2 y z^2.",
      "trap": "Never differentiate all three variables together — only the active variable changes.",
      "check": "Power rule on each variable alone: x^2 -> 2x, y -> 1, z^3 -> 3z^2."
    },
    {
      "step": 2,
      "title": "Plug in the given point (1, 1, 1)",
      "why": "Turns the general formula into the exact slope numbers at (1, 1, 1).",
      "how": "phi_x = 2(1)(1)(1) = 2, phi_y = (1)^2(1)^3 = 1, phi_z = 3(1)^2(1)(1)^2 = 3.",
      "trap": "Check every exponent before multiplying.",
      "check": "(2, 1, 3) are all positive since x, y, z are +1."
    },
    {
      "step": 3,
      "title": "Build the gradient vector nabla(phi)",
      "why": "Combines the 3 slopes into a single vector pointing in the steepest uphill direction.",
      "how": "Attach i, j, k in x, y, z order: nabla(phi) = 2i + j + 3k.",
      "trap": "Do not drop the +1 before j.",
      "check": "Coefficients match Step 2: (2, 1, 3)."
    },
    {
      "step": 4,
      "title": "Normalize direction vector a = i + j + 2k into unit vector a_hat",
      "why": "Directional derivative is rate of change per 1 unit of distance, so direction must have length 1.",
      "how": "|a| = sqrt(1^2 + 1^2 + 2^2) = sqrt(6). Divide every component by sqrt(6): a_hat = (i + j + 2k) / sqrt(6).",
      "trap": "Forgetting to divide by |a| is the #1 way students lose 3 marks here.",
      "check": "(1 + 1 + 4) / 6 = 1."
    },
    {
      "step": 5,
      "title": "Compute dot product nabla(phi) . a_hat",
      "why": "Projects the gradient onto the chosen direction to get one final scalar rate.",
      "how": "(2*1 + 1*1 + 3*2) / sqrt(6) = (2 + 1 + 6) / sqrt(6) = 9 / sqrt(6) = 3*sqrt(6) / 2.",
      "trap": "Answer is a plain number (scalar) — never leave i, j, k in the final answer.",
      "check": "9/sqrt(6) = 9*sqrt(6)/6 = 3*sqrt(6)/2."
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
      "title": "Rewrite both surfaces in phi = 0 form",
      "why": "The normal vector to a surface is nabla(phi) where phi(x,y,z) = 0.",
      "how": "phi_1 = x^2 + y^2 - z^2 - 4; phi_2 = x^2 + y^2 - z - 13.",
      "trap": "Moving z to the right side changes +z to -z.",
      "check": "phi_2 = 0 rearranges back to z = x^2 + y^2 - 13."
    },
    {
      "step": 2,
      "title": "Compute both normal formulas nabla(phi_1) and nabla(phi_2)",
      "why": "Angle between surfaces = angle between their normals.",
      "how": "nabla(phi_1) = 2x i + 2y j - 2z k; nabla(phi_2) = 2x i + 2y j - k.",
      "trap": "phi_2 has -z (power 1), so its z-derivative is -1, NOT -2z.",
      "check": "d/dz(-z^2) = -2z; d/dz(-z) = -1."
    },
    {
      "step": 3,
      "title": "Evaluate n_1 and n_2 at (2, 1, 2)",
      "why": "Gives numerical vectors to compute lengths and dot product.",
      "how": "n_1 = 4i + 2j - 4k; n_2 = 4i + 2j - k.",
      "trap": "Plug (2,1,2) into nabla(phi), never into phi.",
      "check": "2(2)=4, 2(1)=2, -2(2)=-4, constant -1."
    },
    {
      "step": 4,
      "title": "Find magnitudes |n_1| and |n_2|",
      "why": "Needed for the denominator |n_1||n_2| of cos(theta).",
      "how": "|n_1| = sqrt(16 + 4 + 16) = sqrt(36) = 6; |n_2| = sqrt(16 + 4 + 1) = sqrt(21).",
      "trap": "Squares of negatives are positive: (-4)^2 = +16.",
      "check": "sqrt(36) = 6 exactly."
    },
    {
      "step": 5,
      "title": "Compute dot product n_1 . n_2 and cos(theta)",
      "why": "Uses cos(theta) = (n_1 . n_2) / (|n_1||n_2|) to get the angle.",
      "how": "n_1 . n_2 = 4(4) + 2(2) + (-4)(-1) = 16 + 4 + 4 = 24. cos(theta) = 24 / (6*sqrt(21)) = 4 / sqrt(21) -> theta = cos^-1(4/sqrt(21)) ~= 29.21 deg.",
      "trap": "(-4)(-1) = +4! Also check |cos(theta)| <= 1 (4/4.583 = 0.873 <= 1).",
      "check": "24 / 6 = 4."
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
      "title": "Write position vector r in cylindrical coordinates (rho, phi, z)",
      "why": "Connects Cartesian (x,y,z) to cylindrical (rho, phi, z).",
      "how": "x = rho*cos(phi), y = rho*sin(phi), z = z -> r = rho*cos(phi) i + rho*sin(phi) j + z k.",
      "trap": "Do not swap cos(phi) and sin(phi): x uses cos, y uses sin.",
      "check": "x^2 + y^2 = rho^2(cos^2 + sin^2) = rho^2."
    },
    {
      "step": 2,
      "title": "Differentiate r w.r.t. rho, phi, and z",
      "why": "Gives the 3 tangent vectors along the coordinate curves.",
      "how": "dr/d(rho) = cos(phi) i + sin(phi) j; dr/d(phi) = -rho*sin(phi) i + rho*cos(phi) j; dr/dz = k.",
      "trap": "Remember d/d(phi)(cos phi) = -sin(phi) (minus sign!).",
      "check": "dr/dz has only k because x and y have no z."
    },
    {
      "step": 3,
      "title": "Compute scale factors h_rho, h_phi, h_z and unit vectors",
      "why": "Scale factors are tangent lengths; dividing by them gives unit basis vectors.",
      "how": "h_rho = sqrt(cos^2 + sin^2) = 1; h_phi = sqrt(rho^2 sin^2 + rho^2 cos^2) = rho; h_z = 1. Dividing gives e_rho = cos(phi) i + sin(phi) j, e_phi = -sin(phi) i + cos(phi) j, e_z = k.",
      "trap": "Divide dr/d(phi) by rho so e_phi has no rho left inside it.",
      "check": "Scale factors are (1, rho, 1)."
    },
    {
      "step": 4,
      "title": "Show all three dot products equal 0",
      "why": "Mutually perpendicular basis vectors prove orthogonality.",
      "how": "e_rho . e_phi = -sin(phi)cos(phi) + sin(phi)cos(phi) = 0; e_phi . e_z = 0 (no k in e_phi); e_z . e_rho = 0 (no k in e_rho). Hence orthogonal.",
      "trap": "Show all 3 pairs explicitly and write the concluding sentence.",
      "check": "Three zeros = guaranteed 8/8 marks."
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
      "title": "Write F_1, F_2, F_3 cleanly",
      "why": "Separates components for divergence and curl formulas.",
      "how": "F_1 = x / (x^2 + y^2), F_2 = y / (x^2 + y^2), F_3 = 0.",
      "trap": "Both x and y share the full denominator (x^2 + y^2).",
      "check": "F_3 = 0 and neither F_1 nor F_2 depends on z."
    },
    {
      "step": 2,
      "title": "Compute div F using the Quotient Rule",
      "why": "Solenoidal means div F = dF_1/dx + dF_2/dy + dF_3/dz = 0.",
      "how": "dF_1/dx = [(x^2+y^2)(1) - x(2x)] / (x^2+y^2)^2 = (y^2 - x^2)/(x^2+y^2)^2. dF_2/dy = [(x^2+y^2)(1) - y(2y)] / (x^2+y^2)^2 = (x^2 - y^2)/(x^2+y^2)^2. Sum = (y^2 - x^2 + x^2 - y^2)/(x^2+y^2)^2 = 0 -> Solenoidal.",
      "trap": "Quotient rule is (v*u' - u*v')/v^2 — minus in the middle!",
      "check": "Numerators are exact negatives of each other, so they cancel to 0."
    },
    {
      "step": 3,
      "title": "Draw the 3x3 Curl determinant and show Quotient Rule for k-component",
      "why": "Irrotational means curl F = 0; drawing the 3x3 determinant earns full step-marks.",
      "how": "Set up det([[i,j,k],[d/dx,d/dy,d/dz],[F_1,F_2,0]]). The i and j terms are 0 (no z dependence, F_3=0). For k: dF_2/dx = [0 - y(2x)]/(x^2+y^2)^2 = -2xy/(x^2+y^2)^2; dF_1/dy = [0 - x(2y)]/(x^2+y^2)^2 = -2xy/(x^2+y^2)^2. Subtracting gives (-2xy - (-2xy))/(x^2+y^2)^2 = 0 -> Irrotational.",
      "trap": "Do not skip writing the 1-line quotient rule for dF_2/dx and dF_1/dy.",
      "check": "Both partial derivatives equal -2xy/(x^2+y^2)^2, so their difference is 0."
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
      "title": "Compute S_1, S_2, and |A| for the characteristic equation",
      "why": "Shortcut lambda^3 - S_1*lambda^2 + S_2*lambda - |A| = 0 is much faster than expanding |A - lambda I|.",
      "how": "S_1 = 1 + 2 + 3 = 6; S_2 = (6-0) + (3-4) + (2-0) = 7; |A| = 1(6) - 0 + 2(0-4) = -2.",
      "trap": "Because |A| = -2, the -|A| term becomes +2 in lambda^3 - 6*lambda^2 + 7*lambda + 2 = 0.",
      "check": "|A| = -2 != 0 confirms A^-1 exists."
    },
    {
      "step": 2,
      "title": "Replace lambda with A (and constant with 2I)",
      "why": "Cayley-Hamilton says A satisfies its own characteristic equation.",
      "how": "Write A^3 - 6A^2 + 7A + 2I = 0.",
      "trap": "Never forget the identity matrix I on the constant term (+2I).",
      "check": "All 4 terms are 3x3 matrices."
    },
    {
      "step": 3,
      "title": "Compute A^2 = A * A and A^3 = A^2 * A",
      "why": "Needed to verify the matrix equation entry-by-entry.",
      "how": "A^2 = [[5,0,8],[2,4,5],[8,0,13]]; A^3 = [[21,0,34],[12,8,23],[34,0,55]].",
      "trap": "Multiply row-by-column; never square individual elements.",
      "check": "Column 2 of A is [0,2,0]^T, so Column 2 of A^2 is [0,4,0]^T and A^3 is [0,8,0]^T."
    },
    {
      "step": 4,
      "title": "Verify A^3 - 6A^2 + 7A + 2I = 0",
      "why": "Proves Cayley-Hamilton holds for A.",
      "how": "Check diagonal: 21-30+7+2=0, 8-24+14+2=0, 55-78+21+2=0; all off-diagonals also cancel to 0.",
      "trap": "If any entry is non-zero, recheck A^2 and A^3 before moving on.",
      "check": "Result is the 3x3 zero matrix."
    },
    {
      "step": 5,
      "title": "Multiply by A^-1 to isolate A^-1",
      "why": "Avoids computing 9 cofactors — uses A^2 and A you already have.",
      "how": "A^2 - 6A + 7I + 2A^-1 = 0 -> A^-1 = -1/2(A^2 - 6A + 7I) = -1/2[[6,0,-4],[2,-1,-1],[-4,0,2]] = [[-3,0,2],[-1,1/2,1/2],[2,0,-1]].",
      "trap": "Keep the minus sign in -1/2!",
      "check": "Sanity check: Row 1 of A * Col 1 of A^-1 = 1(-3) + 0(-1) + 2(2) = 1."
    }
  ],
  "maths1_m5_q12": [
    {
      "step": 1,
      "title": "Find eigenvalues lambda_1, lambda_2",
      "why": "Eigenvalues form the diagonal of D.",
      "how": "trace = 2, |A| = 0 -> lambda^2 - 2*lambda = 0 -> lambda_1 = 0, lambda_2 = 2.",
      "trap": "Always check lambda_1 + lambda_2 = trace and lambda_1 * lambda_2 = |A|.",
      "check": "0 + 2 = 2 and 0 * 2 = 0."
    },
    {
      "step": 2,
      "title": "Find eigenvectors X_1 and X_2",
      "why": "Eigenvectors become the columns of modal matrix P.",
      "how": "For lambda=0: x - y = 0 -> X_1 = [1, 1]^T. For lambda=2: -x - y = 0 -> X_2 = [1, -1]^T.",
      "trap": "Never choose [0, 0]^T as an eigenvector.",
      "check": "A*X_1 = [0,0]^T = 0*X_1; A*X_2 = [2,-2]^T = 2*X_2."
    },
    {
      "step": 3,
      "title": "Form P and compute P^-1",
      "why": "P and P^-1 perform the diagonalization D = P^-1 A P.",
      "how": "P = [[1,1],[1,-1]], |P| = -2, P^-1 = (1/-2)[[-1,-1],[-1,1]] = (1/2)[[1,1],[1,-1]].",
      "trap": "Swap main diagonal and flip signs of off-diagonal for 2x2 adjugate.",
      "check": "P * P^-1 = I."
    },
    {
      "step": 4,
      "title": "Multiply out D = P^-1 A P explicitly",
      "why": "Showing the actual matrix product earns full step-marks.",
      "how": "A*P = [[0,2],[0,-2]]; P^-1*(A*P) = (1/2)[[0,0],[0,4]] = [[0,0],[0,2]].",
      "trap": "Keep order P^-1 * A * P (not P * A * P^-1).",
      "check": "Diagonal matches eigenvalues (0, 2)."
    },
    {
      "step": 5,
      "title": "Compute A^4 = P * D^4 * P^-1 (SEE Add-on)",
      "why": "Fast matrix power using D^4 = diag(0^4, 2^4) = diag(0, 16).",
      "how": "P*D^4 = [[0,16],[0,-16]]; (P*D^4)*P^-1 = (1/2)[[16,-16],[-16,16]] = [[8,-8],[-8,8]].",
      "trap": "Order flips for A^4: P on the LEFT, P^-1 on the RIGHT.",
      "check": "Check directly: A^2 = 2A -> A^4 = 8A = [[8,-8],[-8,8]]."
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
      "title": "Pick formula by matrix shape (tall vs wide)",
      "why": "Non-square matrices use left or right pseudoinverse depending on dimensions.",
      "how": "A is 3x2 (tall: rows > cols), so use A+ = (A^T A)^-1 A^T. (For wide 2x3 matrices, use A^T (A A^T)^-1.)",
      "trap": "Picking the wrong formula creates a singular 3x3 matrix with det = 0.",
      "check": "A^T A is 2x2 — small and invertible."
    },
    {
      "step": 2,
      "title": "Write A^T and compute A^T A",
      "why": "Builds the small symmetric 2x2 matrix to invert.",
      "how": "A^T = [[1,0,-1],[1,1,1]]. Multiply A^T * A = [[1+0+1, 1+0-1],[1+0-1, 1+1+1]] = [[2,0],[0,3]].",
      "trap": "Watch the -1 in row 1 col 3 of A^T.",
      "check": "A^T A must be symmetric."
    },
    {
      "step": 3,
      "title": "Invert (A^T A)^-1 and multiply by A^T",
      "why": "Completes A+ in two quick lines.",
      "how": "(A^T A)^-1 = [[1/2,0],[0,1/3]] = (1/6)[[3,0],[0,2]]. Multiply by A^T -> A+ = (1/6)[[3,0,-3],[2,2,2]] = [[1/2,0,-1/2],[1/3,1/3,1/3]].",
      "trap": "Row 1 of A^T gets multiplied by 1/2; Row 2 gets multiplied by 1/3.",
      "check": "Verify A+ * A = [[1,0],[0,1]] = I_2."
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
      "title": "Iterations 1 & 2: Start from X^(0) = [1, 1, 1]^T",
      "why": "Multiplies A by X repeatedly to amplify the dominant eigenvector.",
      "how": "Iter 1: A*[1,1,1]^T = [1, 0, 1]^T = 1*[1, 0, 1]^T (lambda=1). Iter 2: A*[1,0,1]^T = [2, -2, 2]^T = 2*[1, -1, 1]^T (lambda=2).",
      "trap": "Notice entry 1 and entry 3 are ALWAYS identical by symmetry — great error check!",
      "check": "Row 2 in Iter 2: -1(1) + 2(0) - 1(1) = -2."
    },
    {
      "step": 2,
      "title": "Iteration 3: Factor out +4 (NOT -4!) to keep lambda positive",
      "why": "A is positive definite (all eigenvalues > 0); factoring +4 avoids a confusing temporary negative eigenvalue.",
      "how": "A*[1,-1,1]^T = [3, -4, 3]^T = 4*[0.75, -1, 0.75]^T (lambda = 4).",
      "trap": "Factoring out -4 writes lambda = -4 which looks wrong on a positive-definite matrix; factoring +4 keeps lambda = +4 clean.",
      "check": "Row 2: -1(1) + 2(-1) - 1(1) = -4."
    },
    {
      "step": 3,
      "title": "Iterations 4 & 5: Finish 5 iterations cleanly",
      "why": "Monday's CIE-2 explicitly asked for 5 iterations — complete all 5 for full marks.",
      "how": "Iter 4: A*[0.75,-1,0.75]^T = [2.5, -3.5, 2.5]^T = 3.5*[0.7143, -1, 0.7143]^T (lambda=3.5). Iter 5: A*[0.7143,-1,0.7143]^T = [2.4286, -3.4286, 2.4286]^T = 3.4286*[0.7083, -1, 0.7083]^T.",
      "trap": "Always state the boxed final answer: lambda ~= 3.4286, X ~= [0.7083, -1, 0.7083]^T.",
      "check": "Converging smoothly toward exact 2 + sqrt(2) ~= 3.4142!"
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
