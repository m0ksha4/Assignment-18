import { INotification } from "../notification.interface";
import admin from 'firebase-admin'
export class FirebaPushNOtificationProvider implements INotification{
    private client:admin.app.App
    constructor(config:any){
        this.client=admin.initializeApp({
            credential:admin.credential.cert(config)
        })
    }
    async send(token: string, data: { title: string; body: string; }): Promise<void> {
     await  this.client.messaging().send({token,data})
    }
    async sendAll(tokens: string[], data: { title: string; body: string; }): Promise<void> {
    await Promise.all(tokens.map((token:string)=>{this.send(token,data)}))
    }
}