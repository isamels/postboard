export class PrivateMessage {
	constructor({
		MESSAGEID,
		TIMESENT,
		TEXTCONTENT,
		ISREAD,
		SENDERID,
		RECEIVERID,
	}) {
		this.messageId = MESSAGEID;
		this.timeSent = TIMESENT;
		this.textContent = TEXTCONTENT;
		this.isRead = ISREAD;
		this.senderId = SENDERID;
		this.receiverId = RECEIVERID;
	}
}
