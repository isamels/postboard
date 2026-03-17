export class Comment {
	constructor({ COMMENTID, TEXTBODY, TIMECOMMENTED, ACCOUNTID, POSTID }) {
		this.commentId = COMMENTID;
		this.textBody = TEXTBODY;
		this.timeComment = TIMECOMMENTED;
		this.accountId = ACCOUNTID;
		this.postId = POSTID;
	}
}
