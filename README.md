# Database Application Project Setup

Please refer to the [sample project setup instructions here](https://www.students.cs.ubc.ca/~cs-304/resources/javascript-oracle-resources/node-setup.html#remote-deploy-item) for more in-depth instructions.

## Prerequisites

- Access to UBC CS undergrad server

## Setup Instructions (Local)

### 1. Create Environment File

Create a `.env` file in the root directory of the project with the following contents:

```
# TODO: Edit the values below this line according to the given placeholders
# Replace 'ora_YOUR-CWL-USERNAME' with "ora_" (no quotation marks) followed by your CWL username.
ORACLE_USER=ora_YOUR-CWL-USERNAME
# Replace 'YOUR-STUDENT-NUMBER' with your actual student number.
ORACLE_PASS=aYOUR-STUDENT-NUMBER


#Adjust the PORT if needed (e.g., if you encounter a "port already occupied" error)
PORT=65535

# -------------- The three lines below should be left unaltered --------------
ORACLE_HOST=dbhost.students.cs.ubc.ca
ORACLE_PORT=1522
ORACLE_DBNAME=stu
```

### 2. Running the Backend Service

In the `backend` directory, run `npm install` to install the backend dependencies.

With Java Instant Client setup, run the `instantclient-setup.sh` and provide the installation path. This will generate the `local-start.sh` file.

1. Run `db-tunnel.sh` to start to connect to the department Oracle databases.
2. Open another terminal session and then run `local-start.sh`.
3. When going to the [backend](http://localhost:65535/), you should see the same page with the same functionality as the starter code for convenience. The `public` folder can be deleted later.

### 3. Running the Frontend Service

In the `frontend` directory, run `npm install` to install the frontend dependencies.

Run `npm run dev` to start the development server. If you visit [frontend](http://localhost:3000/home.html), you should see the same page with the same functionality as the starter code. However, unlike the starter code, this is being served by frontend statically. The `public` folder can be deleted later.

There should be 3 terminal sessions running when setup correctly (SSH, backend, and frontend).
