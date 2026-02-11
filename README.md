# Image to Text Converter
 
A modern web application that extracts text from uploaded images using OCR (Optical Character Recognition) technology. Built with vanilla HTML, CSS, and JavaScript using Tesseract.js.
 
## Features
 
- 🖼️ **Drag & Drop Upload** - Easily upload images by dragging and dropping or clicking to browse
- 🌐 **Multi-Language Support** - Extract text in:
  - English
  - Hindi
  - Assamese
  - Bangla
- 📊 **Real-time Progress** - Visual progress bar during OCR processing
- 📋 **One-Click Copy** - Quickly copy extracted text to clipboard
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ⚡ **Client-Side Processing** - No server required, all processing happens in your browser
 
## Supported Languages
 
|
 Language 
|
 Code 
|
|
----------
|
------
|
|
 English 
|
 eng 
|
|
 Hindi 
|
 hin 
|
|
 Assamese 
|
 asm 
|
|
 Bangla 
|
 ben 
|
## Usage
 
1. Open `index.html` in your web browser
2. Select the language of the text in your image from the dropdown
3. Upload an image by:
   - Dragging and dropping an image into the upload area
   - Clicking the upload area to browse for files
4. Click "Extract Text" to start the OCR process
5. Once complete, the extracted text will appear in the text area
6. Click "Copy to Clipboard" to copy the text
 
## How It Works
 
This application uses [Tesseract.js](https://tesseract.projectnaptha.com/), a pure JavaScript port of the Tesseract OCR engine. Tesseract.js runs entirely in the browser using WebAssembly, which means:
 
- Your images never leave your device
- No internet connection required after initial page load (except for language data)
- Privacy-focused - your data stays local

- ## Browser Compatibility
 
- Chrome/Edge (recommended)
- Firefox
- Safari
- Any modern browser with WebAssembly support
 
## Notes
 
- **First-time use**: When processing text in a language for the first time, the app needs to download the language training data. This may take a moment depending on your internet connection.
- **Image quality**: OCR accuracy depends on image quality. Clear, high-contrast images with good lighting yield the best results.
- **Text size**: Very small text may not be recognized accurately.
 
## Development
 
No build process required! This is a vanilla HTML/CSS/JS application.
 
To run locally:
 
```bash
# Simply open the index.html file in your browser
# Or use a local server for better compatibility
python3 -m http.server 8000
# Then open http://localhost:8000
```
 
## License
 
MIT License
