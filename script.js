const form = document.getElementById('seoForm');
const result = document.getElementById('result');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const domain = formData.get('domain');
    const email = formData.get('email');

    result.textContent = "Audit wird erstellt...";

    const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain, email })
    });

    const data = await response.json();
    result.textContent = data.message;
});