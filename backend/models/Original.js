import { Post } from "./Post.js";

export class Original extends Post {
	constructor({
		POSTID,
		TIMEPOSTED,
		VIEWS,
		TITLE,
		ACCOUNTID,
		COMMUNITYID,
		TEXTBODY,
		MEDIA,
	}) {
		super({ POSTID, TIMEPOSTED, VIEWS, TITLE, ACCOUNTID, COMMUNITYID });
		this.textBody = TEXTBODY;
		this.media = MEDIA;
	}
}
