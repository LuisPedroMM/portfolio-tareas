const fs = require('fs');
const pdfParse = require('pdf-parse');

const pdfPath = 'Tarea6_Unit_Test.pdf';

fs.readFile(pdfPath, (err, data) => {
    if (err) {
        console.error('Error reading PDF:', err);
        return;
    }

    pdfParse(data).then(function(result) {
        console.log('PDF Text Content:');
        console.log(result.text);

        // For images, we can't extract them with pdf-parse, but we can note that
        console.log('\nNote: Images cannot be extracted with pdf-parse. You may need to manually add image files if available.');
    });
});