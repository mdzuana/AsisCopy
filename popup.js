
// Ini adalah satu-satunya tempat Anda perlu mengubah data.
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


document.addEventListener('DOMContentLoaded', () => {
    const dataContainer = document.getElementById('data-container');
    const copyStatus = document.getElementById('copy-status');

    // Buat tampilan data dan tombol salin secara dinamis
    for (const [label, value] of Object.entries(myData)) {
        if (value) { // Hanya tampilkan jika ada nilainya
            const itemDiv = document.createElement('div');
            itemDiv.className = "flex items-center justify-between bg-slate-700 p-2 rounded-md";

            const infoDiv = document.createElement('div');
            infoDiv.className = "flex-grow mr-2";

            const labelSpan = document.createElement('span');
            labelSpan.className = "text-xs text-slate-400 block";
            labelSpan.textContent = label;

            const valueSpan = document.createElement('span');
            valueSpan.className = "text-sm text-white font-mono";
            valueSpan.textContent = value;

            infoDiv.appendChild(labelSpan);
            infoDiv.appendChild(valueSpan);

            const copyButton = document.createElement('button');
            copyButton.textContent = 'Salin';
            copyButton.className = "copy-btn bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-1 px-3 rounded-md text-sm transition duration-200 flex-shrink-0";
            
            copyButton.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(value);

                    copyStatus.textContent = `"${label}" berhasil disalin!`;
                    copyButton.textContent = 'Tersalin!';
                    copyButton.classList.remove('bg-cyan-600');
                    copyButton.classList.add('bg-green-500');

                    setTimeout(() => {
                        copyStatus.textContent = '';
                        copyButton.textContent = 'Salin';
                        copyButton.classList.remove('bg-green-500');
                        copyButton.classList.add('bg-cyan-600');
                    }, 2000);
                } catch (error) {
                    console.error(`Gagal menyalin "${label}" ke clipboard.`, error);
                    copyStatus.textContent = `Gagal menyalin "${label}".`;
                }
            });

            itemDiv.appendChild(infoDiv);
            itemDiv.appendChild(copyButton);
            dataContainer.appendChild(itemDiv);
        }
    }
});
