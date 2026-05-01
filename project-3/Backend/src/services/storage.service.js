const ImageKit = require("@imagekit/nodejs")

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    // publicKey: "public_/IiVuMFbVBdaKpQCVp+uwQBm4c0=",
    // urlEndpoint: "https://ik.imagekit.io/tryelaaz1"
})

async function uploadFile(buffer){
    const result = await imagekit.files.upload({
        file: buffer.toString("base64"),
        fileName: "image.jpg"
    })
    return result;
}


module.exports = uploadFile;