const myData = {
  nama: "",
  firstName: "",
  lastName: "",
  email: "",
  telepon: "",
  alamat: "",
  domisili : "",
  province: "",
  linkedin: "",
  github: "",
  nik: "",
  University: "",
  major : "",
  GPA : "",
  judulSkripsi: ""
};
// --- ---------------------------------------------------- ---


// Fungsi ini akan dieksekusi di halaman web untuk mengisi formulir
function fillPageForm(data) {
    const fieldMappings = {
        'nama': ['full_name', 'fullname', 'nama', 'name', 'your-name'],
        'firstName' : ['first_name'],
        'lastName' :  ['last_name'],
        'email': ['email', 'email_address', 'your-email'],
        'telepon': ['phone', 'phone_number', 'telepon', 'tel', 'your-phone'],
        'alamat': ['address', 'alamat', 'street', 'location'],
        'linkedin': ['linkedin', 'linkedin_url', 'linkedin-profile'],
        'github': ['github', 'github_url', 'github-profile'],
        'domisili': ['city'],
        'province' : ['province'],
        'University' : ['university'],
        'major':['major','programStudi'],
        'GPA' :['gpa'],
        'judulSkripsi' : ['judulSkripsi']
    };

    const allInputs = document.querySelectorAll('input, textarea');

    allInputs.forEach(input => {
        const inputId = input.id ? input.id.toLowerCase() : '';
        const inputName = input.name ? input.name.toLowerCase() : '';
        const inputPlaceholder = input.placeholder ? input.placeholder.toLowerCase() : '';
        const ariaLabel = input.getAttribute('aria-label') ? input.getAttribute('aria-label').toLowerCase() : '';

        for (const key in fieldMappings) {
            if (data[key]) {
                const keywords = fieldMappings[key];
                if (keywords.some(keyword => inputId.includes(keyword) || inputName.includes(keyword) || inputPlaceholder.includes(keyword) || ariaLabel.includes(keyword))) {
                    input.value = data[key];
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                    input.dispatchEvent(new Event('change', { bubbles: true }));
                }
            }
        }
    });
}

// Buat menu konteks (klik kanan) saat ekstensi di-install
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "fill-job-form",
    title: "Isi Formulir Lamaran Kerja",
    contexts: ["page", "editable"]
  });
});

// Dengarkan saat menu konteks di-klik
chrome.contextMenus.onClicked.addListener((info, tab) => {
  console.log("clikd"+info)
  if (info.menuItemId === "fill-job-form") {
    // Langsung jalankan skrip dengan data yang sudah ditanam
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: fillPageForm,
      args: [myData] // Menggunakan objek myData yang sudah didefinisikan di atas
    });
  }
});
