// Safe wrappers: storage can be blocked in some browsers, so we catch errors.
function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
  catch (e) { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

/* ---------- Background page: General / Technical toggle ---------- */
const btnGeneral = document.getElementById("btn-general");
if (btnGeneral) {
  const btnTech = document.getElementById("btn-technical");
  const viewGeneral = document.getElementById("view-general");
  const viewTech = document.getElementById("view-technical");
  const status = document.getElementById("view-status");

  function setView(view, announce) {
    const tech = view === "technical";
    viewGeneral.hidden = tech;
    viewTech.hidden = !tech;
    btnGeneral.setAttribute("aria-pressed", String(!tech));
    btnTech.setAttribute("aria-pressed", String(tech));
    if (announce) status.textContent = "Showing the " + view + " understanding.";
    save("aivaView", view);
  }
  btnGeneral.addEventListener("click", () => setView("general", true));
  btnTech.addEventListener("click", () => setView("technical", true));
  setView(load("aivaView", "general"), false); // default: general
}

/* ---------- Interactive activity ---------- */
const quiz = document.getElementById("quiz");
if (quiz) {
  const questions = [
    { q: "What will my post-op experience look like?",
      a: "Recovery is different for every patient, but most people spend some time in a recovery area after surgery while the care team monitors them. Afterward you may feel tired, sore, or groggy. Your surgeon's discharge instructions will explain pain control, wound care, activity limits, and follow-up visits. If you notice a fever, heavy bleeding, or pain that keeps getting worse, contact your care team right away.",
      yes: "Following up with a nurse is a good idea here, because recovery depends on your specific procedure, your overall health, and your surgeon's plan. The general answer above can describe what many people experience, but it cannot tell you what is normal for you. A nurse can walk you through your own discharge instructions, explain how long you are likely to stay in the recovery area, and describe what pain, swelling, or tiredness is expected for your type of surgery. They can also tell you exactly which symptoms mean you should call and which number to use, including after hours and on weekends. Consider asking: How long will I be in recovery before I go home? What level of pain is expected, and what should I do if my pain medicine is not enough? When can I shower, return to work, and resume normal activities? Who do I call if something feels wrong at night? Writing the answers down, or asking a family member to listen with you, can help because it is common to feel groggy and forget details after surgery.",
      no: "Choosing not to follow up can be reasonable if the answer matched what your surgeon has already told you and you feel clear on the plan. Recovery information is often covered in detail in your written discharge instructions, so keep them somewhere easy to find and read them before the day of surgery, not just afterward. It also helps to have a family member or friend who knows the plan, since you may feel tired or foggy when you first get home. Even if you do not follow up now, a nurse can always confirm details later if anything is unclear. Do not wait if something happens that your instructions do not cover, such as a fever, heavy bleeding, or pain that keeps getting worse. In those cases, contact your care team right away, and if you ever feel something is a true emergency, call your local emergency number." },
    { q: "What are the side effects of my medication?",
      a: "Side effects depend on the specific medication and dose. Common side effects of pain and nausea medicines include drowsiness, constipation, and an upset stomach. Take your medication exactly as prescribed and check the label or ask a pharmacist for the full list. If you have trouble breathing, swelling of the face, or a rash, seek emergency care.",
      yes: "Following up is a wise choice, because the answer above is general and a nurse or pharmacist can look at your actual prescriptions. Side effects depend on the exact medicine, the dose, your age, your other health conditions, and anything else you take, including over-the-counter products, vitamins, and herbal supplements. A nurse or pharmacist can check for interactions, explain when and how to take each medicine, and tell you which side effects are common and mild versus which ones need a call to your care team. They can also help you plan ahead, for example by suggesting ways to manage constipation or an upset stomach before they become a problem. Consider asking: Should I take this with food or on an empty stomach? What should I do if I miss a dose or feel too drowsy? Is it safe to take this with the other medicines and supplements I use? Which side effects mean I should call you right away? Bringing a full list of everything you take makes this conversation much more useful.",
      no: "That can be fine if you have already read the label and the information your pharmacist gave you and you understand how to take each medicine. Side effects can still differ from person to person, so keep the medication information close by and pay attention to how you feel, especially during the first few days. Take each medicine exactly as prescribed, and do not combine it with other medicines, alcohol, or supplements unless your care team says it is safe. If you notice trouble breathing, swelling of the face, lips, or tongue, or a rash, seek emergency care right away. For anything else that worries you, such as dizziness, severe nausea, or side effects that do not go away, call your pharmacist or care team. A nurse can always help confirm details if something does not match your instructions." },
    { q: "What is the general procedure/operation that I'm about to have?",
      a: "Most surgical procedures are done under anesthesia or sedation so you do not feel pain. The surgeon performs the planned steps while the team monitors you throughout. The exact steps depend on your procedure, so review the description from your surgeon and ask your care team about any part that is unclear.",
      yes: "Following up is a great choice. A general description cannot cover the details of your own operation, such as the type of anesthesia you will have, how long the procedure is expected to take, what the risks and benefits are, and what alternatives exist. A nurse can help you understand what happens before, during, and after the procedure, including how to prepare, when to stop eating and drinking, which medicines to take or skip that morning, and what to bring. They can also help you organize your questions for the surgeon so you make the most of your time with them. Consider asking: What type of anesthesia will I have, and who will monitor me? How long will the procedure take, and where will my family wait? What are the main risks, and what are the alternatives? What should I do the night before and the morning of surgery? This is also a good time to share any worries you have, since feeling informed and comfortable is an important part of preparing for surgery.",
      no: "That is understandable if your surgeon has already explained the procedure clearly and you feel comfortable with what to expect. Before surgery day, it is still worth re-reading any written instructions you were given, especially the ones about eating, drinking, and medicines, because these are the details that most often cause delays or cancellations. If you later find part of the plan confusing, or your instructions change, ask your care team before the day of surgery rather than waiting. You should always understand what you are agreeing to, and you are free to ask questions at any point, including right before the procedure. A nurse can help clarify anything that does not seem clear or does not match what you were told." },
    { q: "How can I pay for this?",
      a: "Costs depend on your insurance plan, the type of procedure, and the care facility. Many hospitals have billing or financial counselors who can explain what insurance is likely to cover and discuss payment plans. It is a good idea to contact your insurance company and the hospital's billing office before your procedure.",
      yes: "A nurse can be a helpful starting point, although billing questions are usually answered best by the hospital's billing office or a financial counselor. A nurse can point you to the right person, tell you which department handles estimates and payment plans, and help you figure out which services you will need to ask about, such as the surgeon, the anesthesia team, the facility, lab work, and any follow-up visits. These are often billed separately, which is a common source of surprise bills. Consider asking: Who can give me a written cost estimate before surgery? Do you offer payment plans, discounts, or financial assistance? Is every provider involved in my care covered by my insurance? Do I need prior authorization from my insurance company? Keep notes on who you spoke with and when, and save any estimates or approvals in writing.",
      no: "That makes sense, since a nurse may not have access to your billing or insurance details. The most important step is to contact your insurance company and the hospital's billing office well before the procedure. Ask for a cost estimate, find out what your plan covers, and learn what your deductible, copay, and out-of-pocket maximum are. It is also worth asking whether every provider involved, including the surgeon and anesthesia team, is in your insurance network. If cost is a concern, ask about payment plans or financial assistance, because many hospitals offer them but do not always bring them up. Getting answers early helps you avoid surprises and gives you time to make a plan. If you are unsure whom to call, a nurse can usually point you in the right direction." },
    { q: "Can I drive myself home?",
      a: "In most cases, no. If you receive anesthesia or sedation, you will likely be asked to arrange for another adult to drive you home. Do not drive until your care team says it is safe, especially while taking certain pain medications. Plan your ride before the day of your surgery.",
      yes: "Following up is a smart step, because the rules depend on your type of anesthesia, your procedure, and the medicines you will be taking afterward. Anesthesia and sedation can affect your judgment, reaction time, and coordination for many hours, even if you feel fine, so facilities often will not let you leave alone or may postpone your procedure if you do not have a ride. A nurse can confirm whether you need a responsible adult to take you home, whether that person must also stay with you for a period of time, and when it will be safe to drive again. Consider asking: Can I take a taxi or rideshare, or does someone need to come with me? Does the person driving me need to be present in the building when I am discharged? How long should I avoid driving, and do my pain medicines change that? Arranging a backup ride in case your first plan falls through is also a good idea.",
      no: "This answer is fairly consistent across most procedures, so you may feel confident about arranging a ride, and that is a sensible approach. Plan ahead anyway: line up a trusted adult to take you home before surgery day, and consider having a backup person in case plans change. Many facilities will not allow you to go home alone after anesthesia or sedation, and some will reschedule the procedure if no ride is available. Do not drive until your care team says it is safe, and remember that some pain medicines can make driving unsafe even after the anesthesia has worn off. If your facility's instructions seem different from this answer, follow theirs, and a nurse can help confirm what applies to you." }
  ];
  const answers = new Array(questions.length).fill(null); // "yes", "no", or null
  let index = 0;

  const progress = document.getElementById("q-progress");
  const title = document.getElementById("q-title");
  const answer = document.getElementById("q-answer");
  const form = document.getElementById("q-form");
  const feedback = document.getElementById("q-feedback");
  const prev = document.getElementById("q-prev");
  const next = document.getElementById("q-next");

  function showFeedback() {
    feedback.textContent = "";
    const choice = answers[index];
    if (!choice) return;
    // Show only the discussion for the chosen answer (no intro line)
    const discussion = document.createElement("p");
    discussion.className = "discussion";
    discussion.textContent = questions[index][choice];
    feedback.append(discussion);
    if (answers.every(Boolean)) {
      const total = document.createElement("p");
      total.textContent = "You would follow up with a nurse on " + answers.filter(a => a === "yes").length + " of " + questions.length + " questions.";
      feedback.append(total);
    }
  }
  function render() {
    progress.textContent = "Question " + (index + 1) + " of " + questions.length;
    title.textContent = questions[index].q;
    answer.textContent = questions[index].a;
    form.reset();
    if (answers[index]) form.elements["follow"].value = answers[index];
    prev.disabled = index === 0;
    next.disabled = index === questions.length - 1;
    showFeedback();
  }
  form.addEventListener("submit", e => {
    e.preventDefault();
    const choice = form.elements["follow"].value;
    if (!choice) { feedback.textContent = "Please choose Yes or No before submitting."; return; }
    answers[index] = choice;
    showFeedback();
    feedback.focus();
  });
  prev.addEventListener("click", () => { index--; render(); title.focus(); });
  next.addEventListener("click", () => { index++; render(); title.focus(); });
  quiz.hidden = false;
  render();
}

/* ---------- Discussion board (saved in this browser only) ---------- */
const boardForm = document.getElementById("board-form");
if (boardForm) {
  const select = document.getElementById("board-q");
  const text = document.getElementById("board-text");
  const status = document.getElementById("board-status");
  const list = document.getElementById("board-list");
  const items = document.querySelectorAll("#dq li");
  items.forEach((li, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = "Question " + (i + 1) + ": " + li.textContent.slice(0, 60) + "...";
    select.append(opt);
  });
  let posts = load("aivaPosts", []);

  function renderPosts() {
    list.textContent = "";
    if (posts.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No responses yet. Choose a question and post the first one.";
      list.append(li);
      return;
    }
    posts.forEach(p => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = "Question " + (p.q + 1) + " (" + p.time + ")";
      const body = document.createElement("p");
      body.textContent = p.text; // textContent keeps user text from running as code
      li.append(strong, body);
      list.append(li);
    });
  }
  boardForm.addEventListener("submit", e => {
    e.preventDefault();
    const value = text.value.trim();
    if (!value) { status.textContent = "Please write a response before posting."; status.focus(); return; }
    posts.push({ q: Number(select.value), text: value.slice(0, 500), time: new Date().toLocaleString() });
    save("aivaPosts", posts);
    text.value = "";
    renderPosts();
    status.textContent = "Your response was posted.";
  });
  document.getElementById("board-clear").addEventListener("click", () => {
    if (confirm("Delete all of your saved responses?")) {
      posts = []; save("aivaPosts", posts); renderPosts();
      status.textContent = "Your responses were cleared.";
    }
  });
  renderPosts();
}