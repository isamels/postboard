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

------------ CREATE TABLES -------------------------------------------------------------------------------------------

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

------------ INSERT VALUES -------------------------------------------------------------------------------------------

-- Account(accountId: integer, username: varchar(255), password: varchar(255), bio: varchar(255))
INSERT INTO Account VALUES ( 11111111,
                             'account1',
                             'password1',
                             'bio1' );
INSERT INTO Account VALUES ( 22222222,
                             'account2',
                             'password2',
                             'bio2' );
INSERT INTO Account VALUES ( 33333333,
                             'account3',
                             'password3',
                             'bio3' );
INSERT INTO Account VALUES ( 44444444,
                             'account4',
                             'password4',
                             'bio4' );
INSERT INTO Account VALUES ( 55555555,
                             'account5',
                             'password5',
                             'bio5' );

-- Community(communityId: integer, name: varchar(255), description: varchar(255), timeCreated: timestamp)
INSERT INTO Community VALUES ( 11111111,
                               'community1',
                               'description1',
                               TO_TIMESTAMP('2015-01-01 01:20:15',
                                            'YYYY-MM-DD HH24:MI:SS') );
INSERT INTO Community VALUES ( 22222222,
                               'community2',
                               'description2',
                               TO_TIMESTAMP('2023-02-02 02:20:23',
                                            'YYYY-MM-DD HH24:MI:SS') );
INSERT INTO Community VALUES ( 33333333,
                               'community3',
                               'description3',
                               TO_TIMESTAMP('2024-03-03 03:20:24',
                                            'YYYY-MM-DD HH24:MI:SS') );
INSERT INTO Community VALUES ( 44444444,
                               'community4',
                               'description4',
                               TO_TIMESTAMP('2025-04-04 04:20:25',
                                            'YYYY-MM-DD HH24:MI:SS') );
INSERT INTO Community VALUES ( 55555555,
                               'community5',
                               'description5',
                               TO_TIMESTAMP('2026-05-05 05:20:26',
                                            'YYYY-MM-DD HH24:MI:SS') );

-- ParticipatesIn(accountId: integer, communityId: integer)
INSERT INTO ParticipatesIn VALUES ( 11111111,
                                    11111111 );
INSERT INTO ParticipatesIn VALUES ( 11111111,
                                    22222222 );
INSERT INTO ParticipatesIn VALUES ( 22222222,
                                    11111111 );
INSERT INTO ParticipatesIn VALUES ( 33333333,
                                    22222222 );
INSERT INTO ParticipatesIn VALUES ( 33333333,
                                    33333333 );
INSERT INTO ParticipatesIn VALUES ( 33333333,
                                    44444444 );
INSERT INTO ParticipatesIn VALUES ( 55555555,
                                    55555555 );

-- Post(postId: integer, timePosted: timestamp, views: integer, title: varchar(255), accountId: integer, communityId: integer)
INSERT INTO Post VALUES ( 11111111,
                          TO_TIMESTAMP('2026-02-12 11:00:01',
                                       'YYYY-MM-DD HH24:MI:SS'),
                          111,
                          'post1',
                          11111111,
                          11111111 );
INSERT INTO Post VALUES ( 22222222,
                          TO_TIMESTAMP('2026-02-15 12:00:02',
                                       'YYYY-MM-DD HH24:MI:SS'),
                          22,
                          'post2',
                          22222222,
                          11111111 );
INSERT INTO Post VALUES ( 33333333,
                          TO_TIMESTAMP('2026-02-20 13:00:03',
                                       'YYYY-MM-DD HH24:MI:SS'),
                          333,
                          'post3',
                          33333333,
                          44444444 );
INSERT INTO Post VALUES ( 44444444,
                          TO_TIMESTAMP('2026-02-27 14:00:04',
                                       'YYYY-MM-DD HH24:MI:SS'),
                          4,
                          'post4',
                          44444444,
                          NULL );
INSERT INTO Post VALUES ( 55555555,
                          TO_TIMESTAMP('2026-03-02 15:00:05',
                                       'YYYY-MM-DD HH24:MI:SS'),
                          0,
                          'post5',
                          55555555,
                          55555555 );
INSERT INTO Post VALUES ( 66666666,
                          TO_TIMESTAMP('2026-03-03 16:00:06',
                                       'YYYY-MM-DD HH24:MI:SS'),
                          66,
                          'post6',
                          11111111,
                          22222222 );
INSERT INTO Post VALUES ( 77777777,
                          TO_TIMESTAMP('2026-03-03 17:00:07',
                                       'YYYY-MM-DD HH24:MI:SS'),
                          777,
                          'post7',
                          22222222,
                          22222222 );
INSERT INTO Post VALUES ( 88888888,
                          TO_TIMESTAMP('2026-03-04 18:00:08',
                                       'YYYY-MM-DD HH24:MI:SS'),
                          8,
                          'post8',
                          33333333,
                          22222222 );
INSERT INTO Post VALUES ( 99999123,
                          TO_TIMESTAMP('2026-03-04 19:00:09',
                                       'YYYY-MM-DD HH24:MI:SS'),
                          99,
                          'post9',
                          44444444,
                          NULL );
INSERT INTO Post VALUES ( 99999999,
                          TO_TIMESTAMP('2026-03-05 20:00:10',
                                       'YYYY-MM-DD HH24:MI:SS'),
                          10,
                          'post10',
                          55555555,
                          55555555 );

-- PostPopularity(views: integer, popularity: varchar(255))
INSERT INTO PostPopularity VALUES ( 111,
                                    'Trending' );
INSERT INTO PostPopularity VALUES ( 22,
                                    'Discovered' );
INSERT INTO PostPopularity VALUES ( 333,
                                    'Popular' );
INSERT INTO PostPopularity VALUES ( 4,
                                    'Discovered' );
INSERT INTO PostPopularity VALUES ( 0,
                                    'Unseen' );
INSERT INTO PostPopularity VALUES ( 66,
                                    'Trending' );
INSERT INTO PostPopularity VALUES ( 777,
                                    'Popular' );
INSERT INTO PostPopularity VALUES ( 8,
                                    'Discovered' );
INSERT INTO PostPopularity VALUES ( 99,
                                    'Trending' );
INSERT INTO PostPopularity VALUES ( 10,
                                    'Discovered' );

-- Repost(postId: integer, originalPostId: integer)
INSERT INTO Repost VALUES ( 66666666,
                            11111111 );
INSERT INTO Repost VALUES ( 77777777,
                            22222222 );
INSERT INTO Repost VALUES ( 88888888,
                            33333333 );
INSERT INTO Repost VALUES ( 99999123,
                            44444444 );
INSERT INTO Repost VALUES ( 99999999,
                            55555555 );

-- Original(postId: integer, textBody: varchar(255), media: BLOB)
INSERT INTO Original VALUES ( 11111111,
                              'originalpost1',
                              'https://mech.land/cdn/shop/products/tran-kb-1610-2.jpg' );
INSERT INTO Original VALUES ( 22222222,
                              'originalpost2',
                              'https://mech.land/cdn/shop/products/tran-kb-1610-3.jpg' );
INSERT INTO Original VALUES ( 33333333,
                              NULL,
                              'https://mech.land/cdn/shop/products/tran-kb-1610-1.jpg' );
INSERT INTO Original VALUES ( 44444444,
                              NULL,
                              'https://mech.land/cdn/shop/products/cbx-zzz-2_ae59bf8e-6f03-45ac-9042-98b58ff2d848.jpg' );
INSERT INTO Original VALUES ( 55555555,
                              'originalpost5',
                              'https://mech.land/cdn/shop/products/cbx-zzz-1_fbbbaee4-7a5c-4584-9b8d-b7be88ed97e1.jpg' );

-- Comment(commentId: integer, textBody: varchar(255), timeCommented: timestamp, accountId: integer, postId: integer)
INSERT INTO "Comment" VALUES ( 11111111,
                               'comment1',
                               TO_TIMESTAMP('2026-02-27 11:00:01',
                                            'YYYY-MM-DD HH24:MI:SS'),
                               11111111,
                               11111111 );
INSERT INTO "Comment" VALUES ( 22222222,
                               'comment2',
                               TO_TIMESTAMP('2026-02-28 12:00:01',
                                            'YYYY-MM-DD HH24:MI:SS'),
                               11111111,
                               11111111 );
INSERT INTO "Comment" VALUES ( 33333333,
                               'comment3',
                               TO_TIMESTAMP('2026-03-05 13:00:01',
                                            'YYYY-MM-DD HH24:MI:SS'),
                               33333333,
                               11111111 );
INSERT INTO "Comment" VALUES ( 44444444,
                               'comment4',
                               TO_TIMESTAMP('2026-03-03 17:00:01',
                                            'YYYY-MM-DD HH24:MI:SS'),
                               33333333,
                               77777777 );
INSERT INTO "Comment" VALUES ( 55555555,
                               'comment5',
                               TO_TIMESTAMP('2026-03-05 15:00:01',
                                            'YYYY-MM-DD HH24:MI:SS'),
                               55555555,
                               99999123 );

-- Curation(curationId: integer, title: varchar(255), description: varchar(255), timeCreated: timestamp, lastUpdated: timestamp, accountId: integer)
INSERT INTO Curation VALUES ( 11111111,
                              'title1',
                              'description1',
                              TO_TIMESTAMP('2025-01-01 01:00:01',
                                           'YYYY-MM-DD HH24:MI:SS'),
                              TO_TIMESTAMP('2026-12-01 11:00:01',
                                           'YYYY-MM-DD HH24:MI:SS'),
                              11111111 );
INSERT INTO Curation VALUES ( 22222222,
                              'title2',
                              'description2',
                              TO_TIMESTAMP('2025-02-01 02:00:01',
                                           'YYYY-MM-DD HH24:MI:SS'),
                              TO_TIMESTAMP('2026-12-02 12:00:01',
                                           'YYYY-MM-DD HH24:MI:SS'),
                              22222222 );
INSERT INTO Curation VALUES ( 33333333,
                              'title3',
                              'description3',
                              TO_TIMESTAMP('2025-03-01 03:00:01',
                                           'YYYY-MM-DD HH24:MI:SS'),
                              TO_TIMESTAMP('2026-12-03 13:00:01',
                                           'YYYY-MM-DD HH24:MI:SS'),
                              44444444 );
INSERT INTO Curation VALUES ( 44444444,
                              'title4',
                              'description4',
                              TO_TIMESTAMP('2025-04-01 04:00:01',
                                           'YYYY-MM-DD HH24:MI:SS'),
                              TO_TIMESTAMP('2026-12-04 14:00:01',
                                           'YYYY-MM-DD HH24:MI:SS'),
                              44444444 );
INSERT INTO Curation VALUES ( 55555555,
                              'title5',
                              'description5',
                              TO_TIMESTAMP('2025-05-01 05:00:01',
                                           'YYYY-MM-DD HH24:MI:SS'),
                              TO_TIMESTAMP('2026-12-05 15:00:01',
                                           'YYYY-MM-DD HH24:MI:SS'),
                              55555555 );

-- Keyboard(keyboardId: integer, name: varchar(255), brand: varchar(255), numKeys: integer, price: float, description: varchar(255))
INSERT INTO Keyboard VALUES ( 11111111,
                              'name1',
                              'brand1',
                              30,
                              34.1,
                              'description1' );
INSERT INTO Keyboard VALUES ( 22222222,
                              'name2',
                              'brand2',
                              50,
                              80.2,
                              'description2' );
INSERT INTO Keyboard VALUES ( 33333333,
                              'name3',
                              'brand3',
                              70,
                              129.3,
                              'description3' );
INSERT INTO Keyboard VALUES ( 44444444,
                              'name4',
                              'brand4',
                              90,
                              183.4,
                              'description4' );
INSERT INTO Keyboard VALUES ( 55555555,
                              'name5',
                              'brand5',
                              110,
                              500,
                              'description5' );

-- KeyboardSize(numKeys: integer, size: varchar(255))
INSERT INTO KeyboardSize VALUES ( 30,
                                  'Mini' );
INSERT INTO KeyboardSize VALUES ( 50,
                                  'Mini' );
INSERT INTO KeyboardSize VALUES ( 70,
                                  'Compact' );
INSERT INTO KeyboardSize VALUES ( 90,
                                  'Tenkeyless' );
INSERT INTO KeyboardSize VALUES ( 110,
                                  'Full Size' );

-- KeyboardPrice(price: float, priceRange: varchar(255))
INSERT INTO KeyboardPrice VALUES ( 34.1,
                                   'Entry Level' );
INSERT INTO KeyboardPrice VALUES ( 80.2,
                                   'Mid Range' );
INSERT INTO KeyboardPrice VALUES ( 129.3,
                                   'High End' );
INSERT INTO KeyboardPrice VALUES ( 183.4,
                                   'High End' );
INSERT INTO KeyboardPrice VALUES ( 500,
                                   'Premium' );

-- CurationItem(curationId: integer, keyboardId: integer)
INSERT INTO CurationItem VALUES ( 11111111,
                                  11111111 );
INSERT INTO CurationItem VALUES ( 11111111,
                                  22222222 );
INSERT INTO CurationItem VALUES ( 33333333,
                                  33333333 );
INSERT INTO CurationItem VALUES ( 44444444,
                                  22222222 );
INSERT INTO CurationItem VALUES ( 55555555,
                                  55555555 );

-- MarketplaceItem(itemId: integer, title: varchar(255), description: varchar(255), isSelling: boolean, timeListed: timestamp, price: float, accountId: integer, keyboardId: integer)
INSERT INTO MarketplaceItem VALUES ( 11111111,
                                     'title1',
                                     'description1',
                                     1,
                                     TO_TIMESTAMP('2026-01-11 21:00:01',
                                                  'YYYY-MM-DD HH24:MI:SS'),
                                     30.4,
                                     11111111,
                                     11111111 );
INSERT INTO MarketplaceItem VALUES ( 22222222,
                                     'title2',
                                     'description2',
                                     0,
                                     TO_TIMESTAMP('2026-01-12 21:00:02',
                                                  'YYYY-MM-DD HH24:MI:SS'),
                                     50.1,
                                     11111111,
                                     11111111 );
INSERT INTO MarketplaceItem VALUES ( 33333333,
                                     'title3',
                                     'description3',
                                     0,
                                     TO_TIMESTAMP('2026-01-13 21:00:03',
                                                  'YYYY-MM-DD HH24:MI:SS'),
                                     50.1,
                                     22222222,
                                     11111111 );
INSERT INTO MarketplaceItem VALUES ( 44444444,
                                     'title4',
                                     'description4',
                                     0,
                                     TO_TIMESTAMP('2026-01-14 21:00:04',
                                                  'YYYY-MM-DD HH24:MI:SS'),
                                     50.1,
                                     22222222,
                                     33333333 );
INSERT INTO MarketplaceItem VALUES ( 55555555,
                                     'title5',
                                     'description5',
                                     1,
                                     TO_TIMESTAMP('2026-01-15 21:00:05',
                                                  'YYYY-MM-DD HH24:MI:SS'),
                                     50.1,
                                     55555555,
                                     55555555 );

-- PrivateMessage(messageId: integer, timeSent: timestamp, textContent: varchar(255), isRead: boolean, senderId: integer, receiverId: integer)
INSERT INTO PrivateMessage VALUES ( 11111111,
                                    TO_TIMESTAMP('2025-01-11 21:00:01',
                                                 'YYYY-MM-DD HH24:MI:SS'),
                                    'msg1',
                                    1,
                                    11111111,
                                    22222222 );
INSERT INTO PrivateMessage VALUES ( 22222222,
                                    TO_TIMESTAMP('2025-02-12 22:00:01',
                                                 'YYYY-MM-DD HH24:MI:SS'),
                                    'msg2',
                                    0,
                                    22222222,
                                    11111111 );
INSERT INTO PrivateMessage VALUES ( 33333333,
                                    TO_TIMESTAMP('2025-03-13 23:00:01',
                                                 'YYYY-MM-DD HH24:MI:SS'),
                                    'msg3',
                                    0,
                                    33333333,
                                    11111111 );
INSERT INTO PrivateMessage VALUES ( 44444444,
                                    TO_TIMESTAMP('2025-04-14 00:00:01',
                                                 'YYYY-MM-DD HH24:MI:SS'),
                                    'msg4',
                                    1,
                                    11111111,
                                    44444444 );
INSERT INTO PrivateMessage VALUES ( 55555555,
                                    TO_TIMESTAMP('2025-05-15 05:00:01',
                                                 'YYYY-MM-DD HH24:MI:SS'),
                                    'msg5',
                                    1,
                                    55555555,
                                    44444444 );