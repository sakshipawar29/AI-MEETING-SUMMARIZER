const $ = (sel) => document.querySelector(sel);

const transcriptFile = $('#transcriptFile');
const transcriptText = $('#transcriptText');
const instruction = $('#instruction');
const btnGenerate = $('#btnGenerate');
const summaryDiv = $('#summary');
const modelTag = $('#modelTag');
const btnCopy = $('#btnCopy');
const btnDownload = $('#btnDownload');

const emailTo = $('#emailTo');
const emailSubject = $('#emailSubject');
const btnSend = $('#btnSend');
const emailStatus = $('#emailStatus');

transcriptFile.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const text = await file.text();
  transcriptText.value = text;
});

btnGenerate.addEventListener('click', async () => {
  const transcript = transcriptText.value.trim();
  if (!transcript) {
    alert('Please provide a transcript via file upload or paste text.');
    return;
  }

  btnGenerate.disabled = true;
  btnGenerate.textContent = 'Generating...';

  try {
    const resp = await fetch('/api/summarize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        transcript,
        instruction: instruction.value
      })
    });
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to summarize');
    }
    const data = await resp.json();
    
    summaryDiv.innerText = data.summary;
    modelTag.textContent = data.model ? `model: ${data.model}` : '';
  } catch (err) {
    alert(err.message);
  } finally {
    btnGenerate.disabled = false;
    btnGenerate.textContent = 'Generate Summary';
  }
});

btnCopy.addEventListener('click', async () => {
  const text = summaryDiv.innerText;
  try {
    await navigator.clipboard.writeText(text);
    btnCopy.textContent = 'Copied!';
    setTimeout(() => (btnCopy.textContent = 'Copy'), 1200);
  } catch {
    alert('Copy failed');
  }
});

btnDownload.addEventListener('click', () => {
  const blob = new Blob([summaryDiv.innerText], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'summary.md';
  a.click();
  URL.revokeObjectURL(url);
});

btnSend.addEventListener('click', async () => {
  const to = emailTo.value.trim();
  const summary = summaryDiv.innerText.trim();
  if (!to || !summary) {
    alert('Please fill To and ensure summary is generated/edited.');
    return;
  }
  btnSend.disabled = true;
  btnSend.textContent = 'Sending...';
  emailStatus.textContent = '';
  try {
    const resp = await fetch('/api/email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, subject: emailSubject.value, summary })
    });
    const data = await resp.json();
    if (!resp.ok || !data.ok) throw new Error(data.error || 'Send failed');
    emailStatus.textContent = 'Email sent ✔';
  } catch (err) {
    emailStatus.textContent = 'Error: ' + err.message;
  } finally {
    btnSend.disabled = false;
    btnSend.textContent = 'Send Email';
  }
});
