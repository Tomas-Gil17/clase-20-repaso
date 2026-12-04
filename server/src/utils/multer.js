const multer = require("multer"); // 1.5. Importo Multer

const storage = multer.diskStorage({
    // Se puede acceder a todo lo que sea de la Request y del archivo
    destination: (req, file, callback) => { // Define donde se van a guardar
        // Hay que devolver si hubo un error o no y la ubicación del archivo
        callback(null, "img");
    },
    
    filename: (req, file, callback) => { // Define el nombre
        // Los mimetypes son application/json
        // Puede contener image/png
        // Include valida que esté la palabra image
        const esImagen = file.mimetype.includes("image");
        
        // Si no tiene la palabra image, significa que contiene otro tipo de archivo
        if (!esImagen) {
            // Lanza el error
            callback(new Error("No es una imagen"));
            return
        }
        
        // Dentro de la variable hay algo como image/png o image/jpg
        // Con split convierto en un array separando por la barra
        // Tomo el segundo elemento que sería la extensión
        const extension = file.mimetype.split("/")[1];
        
        const nombreFinal = `${Date.now()}-perfil.${extension}`
        
        callback(null, nombreFinal);
    }
})
// const upload = multer({ dest: "img" }); // dest (destino): Defino en qué carpeta guardo las imágenes 
const upload = multer({ storage: storage, limits: { fieldSize: 1024 * 1024 } }); // dest (destino): Defino en qué carpeta guardo las imágenes 

module.exports = upload;