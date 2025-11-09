
document.addEventListener('DOMContentLoaded', ()=> {
  const y = new Date().getFullYear();
  const el = document.getElementById('year');
  if(el) el.textContent = y;
});

function handleSubmit(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const result = document.getElementById('result');
  result.textContent = `Gracias ${name}. (Este formulario es estático — no envía a servidor.)`;
  form.reset();
  return false;
}
document.getElementById('contact-form').addEventListener('submit', handleSubmit);