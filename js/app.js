/* ==========================================================================
   NexaFlow AI v3 — Neural Canvas, 3D Tilt, Magnetic Buttons, Counters & Auth
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Toast Notification Utility
  const toastEl = document.getElementById("toast");
  function showToast(message, isError = false) {
    if (!toastEl) return;
    toastEl.textContent = (isError ? "⚠️ " : "✅ ") + message;
    toastEl.style.borderColor = isError ? "#ef4444" : "#6366f1";
    toastEl.classList.add("show");
    setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3500);
  }

  // 1. Top Scroll Progress Bar
  const scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    window.addEventListener("scroll", () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = `${percent}%`;
    });
  }

  // 2. Interactive Neural Constellation Particle Network (HTML5 Canvas)
  const canvas = document.getElementById("neuralCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: null, y: null, radius: 160 };
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particleCount = Math.min(55, Math.floor((width * height) / 24000));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      size: Math.random() * 1.8 + 0.8
    }));

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(129, 140, 248, 0.55)";
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.14 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Connect to mouse pointer
        if (mouse.x !== null && mouse.y !== null) {
          const dxm = p.x - mouse.x;
          const dym = p.y - mouse.y;
          const distM = Math.hypot(dxm, dym);
          if (distM < mouse.radius) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(6, 182, 212, ${0.28 * (1 - distM / mouse.radius)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  // 3. Magnetic Buttons Effect
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.16}px, ${y * 0.18}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0px, 0px)";
    });
  });

  // 4. 3D Perspective Tilt on Bento Cards & Hero Workbench
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);

      const rotateX = ((y - rect.height / 2) / rect.height) * -5;
      const rotateY = ((x - rect.width / 2) / rect.width) * 5;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
  });

  const workbenchTilt = document.getElementById("workbenchTilt");
  if (workbenchTilt) {
    workbenchTilt.addEventListener("mousemove", (e) => {
      const rect = workbenchTilt.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / rect.height) * -2.2;
      const rotateY = ((x - rect.width / 2) / rect.width) * 2.2;
      workbenchTilt.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    workbenchTilt.addEventListener("mouseleave", () => {
      workbenchTilt.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
    });
  }

  // 5. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileDrawer.classList.toggle("open");
    });
  }

  // 6. Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // 7. Animated Metric Counter Helper
  function animateMetricValue(el, newText) {
    if (!el) return;
    el.style.opacity = "0.4";
    el.style.transform = "translateY(-4px)";
    setTimeout(() => {
      el.textContent = newText;
      el.style.transition = "all 0.25s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 120);
  }

  // 8. Interactive Hero Workbench Tabs & Live Pipeline Simulation
  const tabData = {
    ops: {
      tasks: "148,920",
      hours: "1,240 hrs",
      reliability: "99.98%",
      log: "Enriched enterprise lead acme.io → Routed to #enterprise-deals (397ms)",
      nodes: [
        { title: "1. Trigger Event", latency: "12ms", desc: "New enterprise signup detected via Stripe Webhook" },
        { title: "2. AI Research Agent", latency: "340ms", desc: "Enriches company headcount, ARR & tech stack via Clearbit" },
        { title: "3. Smart Routing", latency: "45ms", desc: "Updates HubSpot CRM & alerts #enterprise-deals in Slack" }
      ]
    },
    support: {
      tasks: "84,310",
      hours: "910 hrs",
      reliability: "99.94%",
      log: "Resolved ticket #4921 via RAG Docs (confidence: 0.98) in 410ms",
      nodes: [
        { title: "1. Ticket Created", latency: "15ms", desc: "Inbound customer inquiry received via Intercom / Zendesk" },
        { title: "2. RAG Knowledge Lookup", latency: "310ms", desc: "Queries verified docs & checks live user subscription tier" },
        { title: "3. Auto-Resolution", latency: "85ms", desc: "Drafts accurate reply or escalates urgent bugs to Linear" }
      ]
    },
    finance: {
      tasks: "32,450",
      hours: "640 hrs",
      reliability: "100.0%",
      log: "Matched Invoice #INV-884 against PO #2049 → Synced to NetSuite",
      nodes: [
        { title: "1. Invoice PDF Received", latency: "18ms", desc: "Vendor invoice arrives in accounts-payable@company.com" },
        { title: "2. Vision Extraction", latency: "420ms", desc: "Extracts line items, tax IDs, and matches Purchase Order" },
        { title: "3. NetSuite Sync", latency: "60ms", desc: "Posts ledger entry & requests Slack approval if > $5,000" }
      ]
    },
    security: {
      tasks: "215,000",
      hours: "1,850 hrs",
      reliability: "99.99%",
      log: "Verified AWS IAM elevation against Jira ticket SEC-119 → Approved",
      nodes: [
        { title: "1. IAM Role Change", latency: "9ms", desc: "AWS CloudTrail detects new admin privilege assignment" },
        { title: "2. Policy Verification", latency: "190ms", desc: "Cross-checks user against active Okta & Jira tickets" },
        { title: "3. Automated Guardrail", latency: "32ms", desc: "Revokes unapproved keys & notifies SecOps on PagerDuty" }
      ]
    }
  };

  let currentTab = "ops";
  const dashNavItems = document.querySelectorAll(".dash-nav-item");
  dashNavItems.forEach((item) => {
    item.addEventListener("click", () => {
      dashNavItems.forEach((el) => el.classList.remove("active"));
      item.classList.add("active");

      currentTab = item.getAttribute("data-tab");
      const data = tabData[currentTab];
      if (!data) return;

      animateMetricValue(document.getElementById("metricTasks"), data.tasks);
      animateMetricValue(document.getElementById("metricHours"), data.hours);
      animateMetricValue(document.getElementById("metricReliability"), data.reliability);
      document.getElementById("terminalLogMsg").textContent = data.log;

      const workflowCanvas = document.getElementById("workflowCanvas");
      workflowCanvas.innerHTML = data.nodes
        .map(
          (node, idx) => `
          <div class="node-box" id="node${idx}">
            <div class="node-header">
              <h4>${node.title}</h4>
              <span class="node-status">${node.latency}</span>
            </div>
            <p>${node.desc}</p>
          </div>
          ${idx < data.nodes.length - 1 ? '<div class="node-connector"><div class="connector-line"></div></div>' : ""}
        `
        )
        .join("");
    });
  });

  // Live Pipeline Step Simulator
  const simulateBtn = document.getElementById("simulateRunBtn");
  if (simulateBtn) {
    simulateBtn.addEventListener("click", () => {
      const logEl = document.getElementById("terminalLogMsg");
      simulateBtn.disabled = true;
      simulateBtn.textContent = "⏳ Executing...";

      [0, 1, 2].forEach((idx) => {
        setTimeout(() => {
          document.querySelectorAll(".node-box").forEach((n) => n.classList.remove("running"));
          const activeNode = document.getElementById(`node${idx}`);
          if (activeNode) activeNode.classList.add("running");
          if (logEl) logEl.textContent = `Executing Step ${idx + 1} of 3 (${tabData[currentTab].nodes[idx].title})...`;
        }, idx * 550);
      });

      setTimeout(() => {
        document.querySelectorAll(".node-box").forEach((n) => n.classList.remove("running"));
        if (logEl) logEl.textContent = `✓ Completed: ${tabData[currentTab].log}`;
        simulateBtn.disabled = false;
        simulateBtn.textContent = "▶ Simulate Live Run";
        showToast("Pipeline simulation completed successfully!");
      }, 1750);
    });
  }

  // 9. Annual / Monthly Pricing Toggle
  const billingSwitch = document.getElementById("billingSwitch");
  if (billingSwitch) {
    billingSwitch.addEventListener("change", () => {
      const isAnnual = billingSwitch.checked;
      document.querySelectorAll(".price-amount[data-monthly]").forEach((el) => {
        const price = isAnnual ? el.getAttribute("data-annual") : el.getAttribute("data-monthly");
        el.innerHTML = `${price} <span>/ month</span>`;
      });
    });
  }

  // 10. FAQ Accordion
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("open");
    });
  });

  // 11. Show / Hide Password Toggle
  document.querySelectorAll(".toggle-password").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const input = document.getElementById(targetId);
      if (!input) return;
      if (input.type === "password") {
        input.type = "text";
        btn.textContent = "Hide";
      } else {
        input.type = "password";
        btn.textContent = "Show";
      }
    });
  });

  // 12. OAuth SSO Demo Buttons
  document.querySelectorAll(".oauth-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const provider = btn.getAttribute("data-oauth");
      showToast(`Connecting to ${provider} OAuth SSO...`);
    });
  });

  // Forgot Password Link
  const forgotLink = document.getElementById("forgotPasswordLink");
  if (forgotLink) {
    forgotLink.addEventListener("click", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail")?.value.trim();
      if (email && email.includes("@")) {
        showToast(`Password reset link sent to ${email}`);
      } else {
        showToast("Enter your email address above first to receive a reset link.", true);
      }
    });
  }

  // 13. Login Form Validation
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const email = document.getElementById("loginEmail");
      const password = document.getElementById("loginPassword");
      const emailErr = document.getElementById("loginEmailError");
      const passErr = document.getElementById("loginPasswordError");

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        email.classList.add("error");
        emailErr.classList.add("visible");
        valid = false;
      } else {
        email.classList.remove("error");
        emailErr.classList.remove("visible");
      }

      if (password.value.length < 6) {
        password.classList.add("error");
        passErr.classList.add("visible");
        valid = false;
      } else {
        password.classList.remove("error");
        passErr.classList.remove("visible");
      }

      if (valid) {
        showToast("Authenticated! Redirecting to your NexaFlow workspace...");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 1400);
      }
    });
  }

  // 14. Sign Up Form Validation & Password Strength Meter
  const signupPassword = document.getElementById("signupPassword");
  if (signupPassword) {
    signupPassword.addEventListener("input", () => {
      const val = signupPassword.value;
      let score = 0;
      if (val.length >= 8) score++;
      if (/[A-Z]/.test(val)) score++;
      if (/[0-9]/.test(val)) score++;
      if (/[^A-Za-z0-9]/.test(val)) score++;

      const colors = ["#ef4444", "#f59e0b", "#06b6d4", "#10b981"];
      const labels = ["Weak", "Fair", "Strong", "Enterprise-grade"];

      for (let i = 1; i <= 4; i++) {
        const bar = document.getElementById(`bar${i}`);
        if (bar) {
          bar.style.background = i <= score ? colors[score - 1] : "rgba(255,255,255,0.1)";
        }
      }

      const labelEl = document.getElementById("strengthLabel");
      if (labelEl) {
        labelEl.textContent =
          val.length === 0
            ? "Password strength: Enter at least 8 characters"
            : `Password strength: ${labels[Math.max(0, score - 1)]}`;
      }
    });
  }

  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const fullName = document.getElementById("fullName");
      const email = document.getElementById("signupEmail");
      const workspace = document.getElementById("workspaceName");
      const password = document.getElementById("signupPassword");
      const terms = document.getElementById("termsCheck");

      const toggleErr = (input, errId, condition) => {
        const errEl = document.getElementById(errId);
        if (!condition) {
          input.classList.add("error");
          errEl.classList.add("visible");
          valid = false;
        } else {
          input.classList.remove("error");
          errEl.classList.remove("visible");
        }
      };

      toggleErr(fullName, "fullNameError", fullName.value.trim().length >= 2);
      toggleErr(email, "signupEmailError", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
      toggleErr(workspace, "workspaceNameError", workspace.value.trim().length >= 2);
      toggleErr(password, "signupPasswordError", password.value.length >= 8);

      const termsErr = document.getElementById("termsError");
      if (!terms.checked) {
        termsErr.classList.add("visible");
        valid = false;
      } else {
        termsErr.classList.remove("visible");
      }

      if (valid) {
        showToast(`Workspace "${workspace.value.trim()}" created! Redirecting...`);
        setTimeout(() => {
          window.location.href = "login.html";
        }, 1500);
      }
    });
  }
});
