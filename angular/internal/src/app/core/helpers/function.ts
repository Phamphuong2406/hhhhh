import { environment } from 'src/environments/environment';

export function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
}

export function copyToClipBoard(text: string, onComplete?) {
  if (navigator.clipboard && window.isSecureContext) {
    // navigator clipboard api method'
    return navigator.clipboard.writeText(text).then(() => {
      if (onComplete) {
        onComplete();
      }
    });
  } else {
    // text area method
    let textArea = document.createElement('textarea');
    textArea.value = text;
    // make the textarea out of viewport
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    return new Promise((res, rej) => {
      // here the magic happens
      document.execCommand('copy');
      var successful = document.execCommand('copy');
      if (successful) {
        onComplete();
      }
      textArea.remove();
    });
  }
}

export function downloadBase64File(contentBase64, fileName) {
  const linkSource = contentBase64;
  const downloadLink = document.createElement('a');
  document.body.appendChild(downloadLink);
  downloadLink.href = linkSource;
  downloadLink.target = '_self';
  downloadLink.download = fileName;
  downloadLink.click();
}

export function setValueInputTypeDatetimeLocal(date) {
  var isoString = date.toISOString();
  return isoString.substring(0, ((isoString.indexOf('T') | 0) + 6) | 0);
}
