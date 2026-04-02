DROP TABLE CurationItem;
DROP TABLE PrivateMessage;
DROP TABLE MarketplaceItem;
DROP TABLE "Comment";
DROP TABLE Repost;
DROP TABLE Original;
DROP TABLE ParticipatesIn;
DROP TABLE Post;
DROP TABLE Curation;
DROP TABLE PostPopularity;
DROP TABLE KeyboardSize;
DROP TABLE KeyboardPrice;
DROP TABLE Keyboard;
DROP TABLE Community;
DROP TABLE Account;

CREATE TABLE Account (
    accountId INTEGER PRIMARY KEY,
    username  VARCHAR(255) UNIQUE NOT NULL,
    password  VARCHAR(255) NOT NULL,
    bio       VARCHAR(255)
);

CREATE TABLE Community (
    communityId INTEGER PRIMARY KEY,
    name        VARCHAR(255) UNIQUE NOT NULL,
    description VARCHAR(255) NOT NULL,
    timeCreated TIMESTAMP NOT NULL
);

CREATE TABLE ParticipatesIn (
    accountId   INTEGER NOT NULL,
    communityId INTEGER NOT NULL,
    PRIMARY KEY ( accountId,
                  communityId ),
    FOREIGN KEY ( accountId )
        REFERENCES Account ( accountId )
            ON DELETE CASCADE,
    FOREIGN KEY ( communityId )
        REFERENCES Community ( communityId )
            ON DELETE CASCADE
);

CREATE TABLE Post (
    postId      INTEGER PRIMARY KEY,
    timePosted  TIMESTAMP NOT NULL,
    views       INTEGER NOT NULL,
    title       VARCHAR(255) NOT NULL,
    accountId   INTEGER NOT NULL,
    communityId INTEGER,
    FOREIGN KEY ( accountId )
        REFERENCES Account ( accountId )
            ON DELETE CASCADE,
    FOREIGN KEY ( communityId )
        REFERENCES Community ( communityId )
            ON DELETE CASCADE
);

CREATE TABLE PostPopularity (
    views      INTEGER PRIMARY KEY,
    popularity VARCHAR(255) NOT NULL
);

CREATE TABLE Repost (
    postId         INTEGER PRIMARY KEY,
    originalPostId INTEGER NOT NULL,
    FOREIGN KEY ( postId )
        REFERENCES Post ( postId )
            ON DELETE CASCADE,
    FOREIGN KEY ( originalPostId )
        REFERENCES Post ( postId )
            ON DELETE CASCADE
);

CREATE TABLE Original (
    postId   INTEGER PRIMARY KEY,
    FOREIGN KEY ( postId )
        REFERENCES Post ( postId )
            ON DELETE CASCADE,
    textBody VARCHAR(255),
    media    VARCHAR(255)
);

CREATE TABLE "Comment" (
    commentId     INTEGER PRIMARY KEY,
    textBody      VARCHAR(255) NOT NULL,
    timeCommented TIMESTAMP NOT NULL,
    accountId     INTEGER NOT NULL,
    postId        INTEGER NOT NULL,
    FOREIGN KEY ( accountId )
        REFERENCES Account ( accountId )
            ON DELETE CASCADE,
    FOREIGN KEY ( postId )
        REFERENCES Post ( postId )
            ON DELETE CASCADE
);

CREATE TABLE Curation (
    curationId  INTEGER PRIMARY KEY,
    title       VARCHAR(255) NOT NULL,
    description VARCHAR(255) NOT NULL,
    timeCreated TIMESTAMP NOT NULL,
    lastUpdated TIMESTAMP NOT NULL,
    accountId   INTEGER NOT NULL,
    FOREIGN KEY ( accountId )
        REFERENCES Account ( accountId )
            ON DELETE CASCADE
);

CREATE TABLE Keyboard (
    keyboardId  INTEGER PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    brand       VARCHAR(255) NOT NULL,
    numKeys     INTEGER NOT NULL,
    price       FLOAT NOT NULL,
    description VARCHAR(255) NOT NULL
);

CREATE TABLE KeyboardSize (
    numKeys INTEGER PRIMARY KEY,
    "size"  VARCHAR(255) NOT NULL
);

CREATE TABLE KeyboardPrice (
    price      FLOAT PRIMARY KEY,
    priceRange VARCHAR(255) NOT NULL
);

CREATE TABLE CurationItem (
    curationId INTEGER,
    keyboardId INTEGER,
    PRIMARY KEY ( curationId,
                  keyboardId ),
    FOREIGN KEY ( curationId )
        REFERENCES Curation ( curationId )
            ON DELETE CASCADE,
    FOREIGN KEY ( keyboardId )
        REFERENCES Keyboard ( keyboardId )
            ON DELETE CASCADE
);

CREATE TABLE MarketplaceItem (
    itemId      INTEGER PRIMARY KEY,
    title       VARCHAR(255) NOT NULL,
    description VARCHAR(255) NOT NULL,
    isSelling   NUMBER(1) NOT NULL,
    timeListed  TIMESTAMP NOT NULL,
    price       FLOAT NOT NULL,
    accountId   INTEGER NOT NULL,
    keyboardId  INTEGER NOT NULL,
    FOREIGN KEY ( accountId )
        REFERENCES Account ( accountId )
            ON DELETE CASCADE,
    FOREIGN KEY ( keyboardId )
        REFERENCES Keyboard ( keyboardId )
            ON DELETE CASCADE
);

CREATE TABLE PrivateMessage (
    messageId   INTEGER PRIMARY KEY,
    timeSent    TIMESTAMP NOT NULL,
    textContent VARCHAR(255) NOT NULL,
    isRead      NUMBER(1) NOT NULL,
    senderId    INTEGER NOT NULL,
    receiverId  INTEGER NOT NULL,
    FOREIGN KEY ( senderId )
        REFERENCES Account ( accountId )
            ON DELETE CASCADE,
    FOREIGN KEY ( receiverId )
        REFERENCES Account ( accountId )
            ON DELETE CASCADE
);