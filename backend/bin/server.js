import cors from "cors";
import express from "express";
import { router as accountRouter } from "../controllers/AccountController.js";
import { router as appController } from "../controllers/appController.js";
import { router as commentController } from "../controllers/CommentController.js";
import { router as communityController } from "../controllers/CommunityController.js";
import { router as curationController } from "../controllers/CurationController.js";
import { router as curationItemController } from "../controllers/CurationItemController.js";
import { router as keyboardController } from "../controllers/KeyboardController.js";
import { router as marketplaceItemController } from "../controllers/MarketplaceItemController.js";
import { router as originalController } from "../controllers/OriginalController.js";
import { router as privateMessageController } from "../controllers/PrivateMessageController.js";
import { router as repostController } from "../controllers/RepostController.js";
import { router as usersServiceController } from "../controllers/UsersServicesController.js";
import { router as keyboardServiceController } from "../controllers/KeyboardServiceController.js";
import { router as participationController } from "../controllers/ParticipationController.js";

// Load environment variables from .env file
// Ensure your .env file has the required database credentials.
import loadEnvFile from "../utils/envUtil.js";

const envVariables = loadEnvFile("./.env");

const app = express();
const PORT = envVariables.PORT || 65534; // Adjust the PORT if needed (e.g., if you encounter a "port already occupied" error)

// Middleware setup
app.use(express.static("public")); // Serve static files from the 'public' directory
app.use(express.json()); // Parse incoming JSON payloads
app.use(cors());

// If you prefer some other file as default page other than 'index.html',
//      you can adjust and use the bellow line of code to
//      route to send 'DEFAULT_FILE_NAME.html' as default for root URL
// app.get('/', (req, res) => {
//     res.sendFile(__dirname + '/public/DEFAULT_FILE_NAME.html');
// });

// mount the router
app.use("/", appController);
app.use("/accounts", accountRouter);
app.use("/keyboards", keyboardController);
app.use("/communities", communityController);
app.use("/participants", participationController);
app.use("/originals", originalController);
app.use("/reposts", repostController);
app.use("/comments", commentController);
app.use("/curations", curationController);
app.use("/curation-items", curationItemController);
app.use("/marketplace-items", marketplaceItemController);
app.use("/private-messages", privateMessageController);
app.use("/keyboards-stat", keyboardServiceController);
app.use("/users-stat", usersServiceController);

// ----------------------------------------------------------
// Starting the server
app.listen(PORT, () => {
	console.log(`Server running at http://localhost:${PORT}/`);
});
