import {keccak256,toUtf8Bytes} from "ethers";
import QRCode from "qrcode";
import {v4 as uuidv4} from "uuid";
import fs from "fs";

const phone="9876543210";
const time_slot="2025-11-30 10:00AM";
const ticketId=uuidv4();

const phonehash=keccak256(toUtf8Bytes(phone));
const ticketIdhash=keccak256(toUtf8Bytes(ticketId));

const qr_text=
    "temple pass\n"+
    "slot: "+time_slot+"\n"+
    "user: "+phonehash+"\n"+
    "ticket: "+ticketIdhash+"\n";

const pass=keccak256(toUtf8Bytes(qr_text));

console.log(qr_text);
console.log(pass);

fs.writeFileSync("pass.txt",pass);

QRCode.toFile("temple_pass.png",qr_text,{width:600 },()=>{
    console.log("qr generated");
});
