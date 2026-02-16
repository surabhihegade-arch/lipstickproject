document.getElementById('leadForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const messageEl = document.getElementById('formMessage');
    const btn = document.getElementById('submitBtn');

    // Disable button to prevent double submit
    btn.disabled = true;
    btn.textContent = 'Processing...';

    try {
        const response = await fetch('http://localhost:3000/api/leads', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email })
        });

        const data = await response.json();

        if (response.ok) {
            messageEl.textContent = data.message;
            messageEl.style.color = '#ffd700'; // Gold
            this.reset();
        } else {
            messageEl.textContent = data.error;
            messageEl.style.color = '#d72638'; // Red
        }
    } catch (error) {
        messageEl.textContent = 'Something went wrong. Please try again.';
        messageEl.style.color = '#d72638';
    } finally {
        messageEl.style.display = 'block';
        btn.disabled = false;
        btn.textContent = 'Reserve Now';
    }
});
