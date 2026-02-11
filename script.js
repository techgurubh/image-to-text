// DOM Elements
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const imagePreview = document.getElementById('imagePreview');
const previewImg = document.getElementById('previewImg');
const removeBtn = document.getElementById('removeBtn');
const convertBtn = document.getElementById('convertBtn');
const languageSelect = document.getElementById('language');
const progressSection = document.getElementById('progressSection');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const resultSection = document.getElementById('resultSection');
const resultText = document.getElementById('resultText');
const copyBtn = document.getElementById('copyBtn');
const toast = document.getElementById('toast');
 
// State
let currentFile = null;
let isProcessing = false;
 
// Event Listeners
uploadArea.addEventListener('click', () => fileInput.click());
 
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
});
 
uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag-over');
});
 
uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
});
 
fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFile(e.target.files[0]);
    }
});
 
removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    resetUpload();
});
 
convertBtn.addEventListener('click', startOCR);
 
copyBtn.addEventListener('click', copyToClipboard);
 
// File Handling
function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        showToast('Please upload an image file', 'error');
        return;
    }
 
    currentFile = file;
    const reader = new FileReader();
    
    reader.onload = (e) => {
        previewImg.src = e.target.result;
        uploadArea.hidden = true;
        imagePreview.hidden = false;
        convertBtn.disabled = false;
        resultSection.hidden = true;
        resultText.value = '';
    };
    
    reader.readAsDataURL(file);
}

function resetUpload() {
    currentFile = null;
    fileInput.value = '';
    previewImg.src = '';
    uploadArea.hidden = false;
    imagePreview.hidden = true;
    convertBtn.disabled = true;
    resultSection.hidden = true;
    resultText.value = '';
    progressSection.hidden = true;
    progressFill.style.width = '0%';
}
 
// OCR Processing
async function startOCR() {
    if (!currentFile || isProcessing) return;
 
    isProcessing = true;
    convertBtn.disabled = true;
    convertBtn.textContent = 'Processing...';
    progressSection.hidden = false;
    resultSection.hidden = true;
 
    const language = languageSelect.value;
    const imageUrl = previewImg.src;
 
    try {
        const result = await Tesseract.recognize(
            imageUrl,
            language,
            {
                logger: updateProgress
            }
        );
 
        displayResult(result.data.text);
        showToast('Text extracted successfully!', 'success');
    } catch (error) {
        console.error('OCR Error:', error);
        showToast('Failed to extract text. Please try again.', 'error');
    } finally {
        isProcessing = false;
        convertBtn.disabled = false;
        convertBtn.textContent = 'Extract Text';
        progressSection.hidden = true;
        progressFill.style.width = '0%';
    }
}
 
function updateProgress(message) {
    if (message.status === 'recognizing text') {
        const progress = Math.round(message.progress * 100);
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `Processing: ${progress}%`;
    } else if (message.status === 'loading language traineddata') {
        const progress = Math.round(message.progress * 100);
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `Loading language data: ${progress}%`;
    } else {
        progressText.textContent = message.status;
    }
}
 
function displayResult(text) {
    resultText.value = text || 'No text found in the image.';
    resultSection.hidden = false;
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
 
// Copy Functionality
async function copyToClipboard() {
    if (!resultText.value) return;
 
    try {
        await navigator.clipboard.writeText(resultText.value);
        copyBtn.classList.add('copied');
        copyBtn.innerHTML = '<span class="copy-icon">✓</span> Copied!';
        showToast('Text copied to clipboard!', 'success');
 
        setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyBtn.innerHTML = '<span class="copy-icon">📋</span> Copy to Clipboard';
        }, 2000);
    } catch (err) {
        showToast('Failed to copy text', 'error');
    }
}

// Toast Notification
function showToast(message, type = 'info') {
    toast.textContent = message;
    toast.className = `toast ${type} show`;
 
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
 
// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'c' && document.activeElement === resultText) {
        // Let the default copy work
        return;
    }
});
