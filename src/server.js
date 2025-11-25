import "dotenv/config";
import envLoader from "./config/envLoader.js";

const PORT = envLoader.port;

import app from "./app.js";
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
