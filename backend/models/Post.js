export class Post {
	constructor({ POSTID, TIMEPOSTED, VIEWS, TITLE, ACCOUNTID, COMMUNITYID }) {
		this.postId = POSTID;
		this.timePosted = TIMEPOSTED;
		this.views = VIEWS;
		this.title = TITLE;
		this.accountId = ACCOUNTID;
		this.communityId = COMMUNITYID;
	}
}
