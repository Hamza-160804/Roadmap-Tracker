# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetCurrentUser*](#getcurrentuser)
  - [*ListAllUsers*](#listallusers)
  - [*GetRoadmap*](#getroadmap)
  - [*ListRoadmaps*](#listroadmaps)
  - [*GetMilestone*](#getmilestone)
  - [*ListMilestones*](#listmilestones)
  - [*GetTask*](#gettask)
  - [*ListTasks*](#listtasks)
  - [*GetProject*](#getproject)
  - [*ListProjects*](#listprojects)
  - [*GetProgressLog*](#getprogresslog)
  - [*ListMyProgressLogs*](#listmyprogresslogs)
- [**Mutations**](#mutations)
  - [*CreateUser*](#createuser)
  - [*UpdateCurrentUser*](#updatecurrentuser)
  - [*DeleteCurrentUser*](#deletecurrentuser)
  - [*CreateRoadmap*](#createroadmap)
  - [*UpdateRoadmap*](#updateroadmap)
  - [*DeleteRoadmap*](#deleteroadmap)
  - [*CreateMilestone*](#createmilestone)
  - [*UpdateMilestone*](#updatemilestone)
  - [*DeleteMilestone*](#deletemilestone)
  - [*CreateTask*](#createtask)
  - [*UpdateTask*](#updatetask)
  - [*DeleteTask*](#deletetask)
  - [*CreateProject*](#createproject)
  - [*UpdateProject*](#updateproject)
  - [*DeleteProject*](#deleteproject)
  - [*CreateProgressLog*](#createprogresslog)
  - [*UpdateProgressLog*](#updateprogresslog)
  - [*DeleteProgressLog*](#deleteprogresslog)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetCurrentUser
You can execute the `GetCurrentUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getCurrentUser(options?: ExecuteQueryOptions): QueryPromise<GetCurrentUserData, undefined>;

interface GetCurrentUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserData, undefined>;
}
export const getCurrentUserRef: GetCurrentUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCurrentUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetCurrentUserData, undefined>;

interface GetCurrentUserRef {
  ...
  (dc: DataConnect): QueryRef<GetCurrentUserData, undefined>;
}
export const getCurrentUserRef: GetCurrentUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCurrentUserRef:
```typescript
const name = getCurrentUserRef.operationName;
console.log(name);
```

### Variables
The `GetCurrentUser` query has no variables.
### Return Type
Recall that executing the `GetCurrentUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCurrentUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCurrentUserData {
  user?: {
    email: string;
    displayName: string;
    bio?: string | null;
  };
}
```
### Using `GetCurrentUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCurrentUser } from '@dataconnect/generated';


// Call the `getCurrentUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCurrentUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCurrentUser(dataConnect);

console.log(data.user);

// Or, you can use the `Promise` API.
getCurrentUser().then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

### Using `GetCurrentUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCurrentUserRef } from '@dataconnect/generated';


// Call the `getCurrentUserRef()` function to get a reference to the query.
const ref = getCurrentUserRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCurrentUserRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.user);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

## ListAllUsers
You can execute the `ListAllUsers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listAllUsers(options?: ExecuteQueryOptions): QueryPromise<ListAllUsersData, undefined>;

interface ListAllUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllUsersData, undefined>;
}
export const listAllUsersRef: ListAllUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAllUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllUsersData, undefined>;

interface ListAllUsersRef {
  ...
  (dc: DataConnect): QueryRef<ListAllUsersData, undefined>;
}
export const listAllUsersRef: ListAllUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAllUsersRef:
```typescript
const name = listAllUsersRef.operationName;
console.log(name);
```

### Variables
The `ListAllUsers` query has no variables.
### Return Type
Recall that executing the `ListAllUsers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAllUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAllUsersData {
  users: ({
    displayName: string;
    avatarUrl?: string | null;
  })[];
}
```
### Using `ListAllUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAllUsers } from '@dataconnect/generated';


// Call the `listAllUsers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAllUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAllUsers(dataConnect);

console.log(data.users);

// Or, you can use the `Promise` API.
listAllUsers().then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `ListAllUsers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAllUsersRef } from '@dataconnect/generated';


// Call the `listAllUsersRef()` function to get a reference to the query.
const ref = listAllUsersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAllUsersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## GetRoadmap
You can execute the `GetRoadmap` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getRoadmap(vars: GetRoadmapVariables, options?: ExecuteQueryOptions): QueryPromise<GetRoadmapData, GetRoadmapVariables>;

interface GetRoadmapRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetRoadmapVariables): QueryRef<GetRoadmapData, GetRoadmapVariables>;
}
export const getRoadmapRef: GetRoadmapRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getRoadmap(dc: DataConnect, vars: GetRoadmapVariables, options?: ExecuteQueryOptions): QueryPromise<GetRoadmapData, GetRoadmapVariables>;

interface GetRoadmapRef {
  ...
  (dc: DataConnect, vars: GetRoadmapVariables): QueryRef<GetRoadmapData, GetRoadmapVariables>;
}
export const getRoadmapRef: GetRoadmapRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getRoadmapRef:
```typescript
const name = getRoadmapRef.operationName;
console.log(name);
```

### Variables
The `GetRoadmap` query requires an argument of type `GetRoadmapVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetRoadmapVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetRoadmap` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetRoadmapData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetRoadmapData {
  roadmap?: {
    title: string;
    description?: string | null;
  };
}
```
### Using `GetRoadmap`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getRoadmap, GetRoadmapVariables } from '@dataconnect/generated';

// The `GetRoadmap` query requires an argument of type `GetRoadmapVariables`:
const getRoadmapVars: GetRoadmapVariables = {
  id: ..., 
};

// Call the `getRoadmap()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getRoadmap(getRoadmapVars);
// Variables can be defined inline as well.
const { data } = await getRoadmap({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getRoadmap(dataConnect, getRoadmapVars);

console.log(data.roadmap);

// Or, you can use the `Promise` API.
getRoadmap(getRoadmapVars).then((response) => {
  const data = response.data;
  console.log(data.roadmap);
});
```

### Using `GetRoadmap`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getRoadmapRef, GetRoadmapVariables } from '@dataconnect/generated';

// The `GetRoadmap` query requires an argument of type `GetRoadmapVariables`:
const getRoadmapVars: GetRoadmapVariables = {
  id: ..., 
};

// Call the `getRoadmapRef()` function to get a reference to the query.
const ref = getRoadmapRef(getRoadmapVars);
// Variables can be defined inline as well.
const ref = getRoadmapRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getRoadmapRef(dataConnect, getRoadmapVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.roadmap);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.roadmap);
});
```

## ListRoadmaps
You can execute the `ListRoadmaps` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listRoadmaps(options?: ExecuteQueryOptions): QueryPromise<ListRoadmapsData, undefined>;

interface ListRoadmapsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListRoadmapsData, undefined>;
}
export const listRoadmapsRef: ListRoadmapsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listRoadmaps(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListRoadmapsData, undefined>;

interface ListRoadmapsRef {
  ...
  (dc: DataConnect): QueryRef<ListRoadmapsData, undefined>;
}
export const listRoadmapsRef: ListRoadmapsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listRoadmapsRef:
```typescript
const name = listRoadmapsRef.operationName;
console.log(name);
```

### Variables
The `ListRoadmaps` query has no variables.
### Return Type
Recall that executing the `ListRoadmaps` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListRoadmapsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListRoadmapsData {
  roadmaps: ({
    title: string;
  })[];
}
```
### Using `ListRoadmaps`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listRoadmaps } from '@dataconnect/generated';


// Call the `listRoadmaps()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listRoadmaps();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listRoadmaps(dataConnect);

console.log(data.roadmaps);

// Or, you can use the `Promise` API.
listRoadmaps().then((response) => {
  const data = response.data;
  console.log(data.roadmaps);
});
```

### Using `ListRoadmaps`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listRoadmapsRef } from '@dataconnect/generated';


// Call the `listRoadmapsRef()` function to get a reference to the query.
const ref = listRoadmapsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listRoadmapsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.roadmaps);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.roadmaps);
});
```

## GetMilestone
You can execute the `GetMilestone` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getMilestone(vars: GetMilestoneVariables, options?: ExecuteQueryOptions): QueryPromise<GetMilestoneData, GetMilestoneVariables>;

interface GetMilestoneRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMilestoneVariables): QueryRef<GetMilestoneData, GetMilestoneVariables>;
}
export const getMilestoneRef: GetMilestoneRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMilestone(dc: DataConnect, vars: GetMilestoneVariables, options?: ExecuteQueryOptions): QueryPromise<GetMilestoneData, GetMilestoneVariables>;

interface GetMilestoneRef {
  ...
  (dc: DataConnect, vars: GetMilestoneVariables): QueryRef<GetMilestoneData, GetMilestoneVariables>;
}
export const getMilestoneRef: GetMilestoneRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMilestoneRef:
```typescript
const name = getMilestoneRef.operationName;
console.log(name);
```

### Variables
The `GetMilestone` query requires an argument of type `GetMilestoneVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetMilestoneVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetMilestone` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMilestoneData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetMilestoneData {
  milestone?: {
    title: string;
    status: string;
  };
}
```
### Using `GetMilestone`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMilestone, GetMilestoneVariables } from '@dataconnect/generated';

// The `GetMilestone` query requires an argument of type `GetMilestoneVariables`:
const getMilestoneVars: GetMilestoneVariables = {
  id: ..., 
};

// Call the `getMilestone()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMilestone(getMilestoneVars);
// Variables can be defined inline as well.
const { data } = await getMilestone({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMilestone(dataConnect, getMilestoneVars);

console.log(data.milestone);

// Or, you can use the `Promise` API.
getMilestone(getMilestoneVars).then((response) => {
  const data = response.data;
  console.log(data.milestone);
});
```

### Using `GetMilestone`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMilestoneRef, GetMilestoneVariables } from '@dataconnect/generated';

// The `GetMilestone` query requires an argument of type `GetMilestoneVariables`:
const getMilestoneVars: GetMilestoneVariables = {
  id: ..., 
};

// Call the `getMilestoneRef()` function to get a reference to the query.
const ref = getMilestoneRef(getMilestoneVars);
// Variables can be defined inline as well.
const ref = getMilestoneRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMilestoneRef(dataConnect, getMilestoneVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.milestone);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.milestone);
});
```

## ListMilestones
You can execute the `ListMilestones` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMilestones(vars: ListMilestonesVariables, options?: ExecuteQueryOptions): QueryPromise<ListMilestonesData, ListMilestonesVariables>;

interface ListMilestonesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListMilestonesVariables): QueryRef<ListMilestonesData, ListMilestonesVariables>;
}
export const listMilestonesRef: ListMilestonesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMilestones(dc: DataConnect, vars: ListMilestonesVariables, options?: ExecuteQueryOptions): QueryPromise<ListMilestonesData, ListMilestonesVariables>;

interface ListMilestonesRef {
  ...
  (dc: DataConnect, vars: ListMilestonesVariables): QueryRef<ListMilestonesData, ListMilestonesVariables>;
}
export const listMilestonesRef: ListMilestonesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMilestonesRef:
```typescript
const name = listMilestonesRef.operationName;
console.log(name);
```

### Variables
The `ListMilestones` query requires an argument of type `ListMilestonesVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListMilestonesVariables {
  roadmapId: UUIDString;
}
```
### Return Type
Recall that executing the `ListMilestones` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMilestonesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListMilestonesData {
  milestones: ({
    title: string;
  })[];
}
```
### Using `ListMilestones`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMilestones, ListMilestonesVariables } from '@dataconnect/generated';

// The `ListMilestones` query requires an argument of type `ListMilestonesVariables`:
const listMilestonesVars: ListMilestonesVariables = {
  roadmapId: ..., 
};

// Call the `listMilestones()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMilestones(listMilestonesVars);
// Variables can be defined inline as well.
const { data } = await listMilestones({ roadmapId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMilestones(dataConnect, listMilestonesVars);

console.log(data.milestones);

// Or, you can use the `Promise` API.
listMilestones(listMilestonesVars).then((response) => {
  const data = response.data;
  console.log(data.milestones);
});
```

### Using `ListMilestones`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMilestonesRef, ListMilestonesVariables } from '@dataconnect/generated';

// The `ListMilestones` query requires an argument of type `ListMilestonesVariables`:
const listMilestonesVars: ListMilestonesVariables = {
  roadmapId: ..., 
};

// Call the `listMilestonesRef()` function to get a reference to the query.
const ref = listMilestonesRef(listMilestonesVars);
// Variables can be defined inline as well.
const ref = listMilestonesRef({ roadmapId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMilestonesRef(dataConnect, listMilestonesVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.milestones);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.milestones);
});
```

## GetTask
You can execute the `GetTask` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getTask(vars: GetTaskVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskData, GetTaskVariables>;

interface GetTaskRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTaskVariables): QueryRef<GetTaskData, GetTaskVariables>;
}
export const getTaskRef: GetTaskRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getTask(dc: DataConnect, vars: GetTaskVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskData, GetTaskVariables>;

interface GetTaskRef {
  ...
  (dc: DataConnect, vars: GetTaskVariables): QueryRef<GetTaskData, GetTaskVariables>;
}
export const getTaskRef: GetTaskRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getTaskRef:
```typescript
const name = getTaskRef.operationName;
console.log(name);
```

### Variables
The `GetTask` query requires an argument of type `GetTaskVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetTaskVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetTask` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetTaskData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetTaskData {
  task?: {
    title: string;
    isCompleted: boolean;
  };
}
```
### Using `GetTask`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getTask, GetTaskVariables } from '@dataconnect/generated';

// The `GetTask` query requires an argument of type `GetTaskVariables`:
const getTaskVars: GetTaskVariables = {
  id: ..., 
};

// Call the `getTask()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getTask(getTaskVars);
// Variables can be defined inline as well.
const { data } = await getTask({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getTask(dataConnect, getTaskVars);

console.log(data.task);

// Or, you can use the `Promise` API.
getTask(getTaskVars).then((response) => {
  const data = response.data;
  console.log(data.task);
});
```

### Using `GetTask`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getTaskRef, GetTaskVariables } from '@dataconnect/generated';

// The `GetTask` query requires an argument of type `GetTaskVariables`:
const getTaskVars: GetTaskVariables = {
  id: ..., 
};

// Call the `getTaskRef()` function to get a reference to the query.
const ref = getTaskRef(getTaskVars);
// Variables can be defined inline as well.
const ref = getTaskRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getTaskRef(dataConnect, getTaskVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.task);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.task);
});
```

## ListTasks
You can execute the `ListTasks` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTasks(vars: ListTasksVariables, options?: ExecuteQueryOptions): QueryPromise<ListTasksData, ListTasksVariables>;

interface ListTasksRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTasksVariables): QueryRef<ListTasksData, ListTasksVariables>;
}
export const listTasksRef: ListTasksRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTasks(dc: DataConnect, vars: ListTasksVariables, options?: ExecuteQueryOptions): QueryPromise<ListTasksData, ListTasksVariables>;

interface ListTasksRef {
  ...
  (dc: DataConnect, vars: ListTasksVariables): QueryRef<ListTasksData, ListTasksVariables>;
}
export const listTasksRef: ListTasksRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTasksRef:
```typescript
const name = listTasksRef.operationName;
console.log(name);
```

### Variables
The `ListTasks` query requires an argument of type `ListTasksVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListTasksVariables {
  milestoneId: UUIDString;
}
```
### Return Type
Recall that executing the `ListTasks` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTasksData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTasksData {
  tasks: ({
    title: string;
  })[];
}
```
### Using `ListTasks`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTasks, ListTasksVariables } from '@dataconnect/generated';

// The `ListTasks` query requires an argument of type `ListTasksVariables`:
const listTasksVars: ListTasksVariables = {
  milestoneId: ..., 
};

// Call the `listTasks()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTasks(listTasksVars);
// Variables can be defined inline as well.
const { data } = await listTasks({ milestoneId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTasks(dataConnect, listTasksVars);

console.log(data.tasks);

// Or, you can use the `Promise` API.
listTasks(listTasksVars).then((response) => {
  const data = response.data;
  console.log(data.tasks);
});
```

### Using `ListTasks`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTasksRef, ListTasksVariables } from '@dataconnect/generated';

// The `ListTasks` query requires an argument of type `ListTasksVariables`:
const listTasksVars: ListTasksVariables = {
  milestoneId: ..., 
};

// Call the `listTasksRef()` function to get a reference to the query.
const ref = listTasksRef(listTasksVars);
// Variables can be defined inline as well.
const ref = listTasksRef({ milestoneId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTasksRef(dataConnect, listTasksVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.tasks);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.tasks);
});
```

## GetProject
You can execute the `GetProject` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getProject(vars: GetProjectVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectData, GetProjectVariables>;

interface GetProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProjectVariables): QueryRef<GetProjectData, GetProjectVariables>;
}
export const getProjectRef: GetProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getProject(dc: DataConnect, vars: GetProjectVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectData, GetProjectVariables>;

interface GetProjectRef {
  ...
  (dc: DataConnect, vars: GetProjectVariables): QueryRef<GetProjectData, GetProjectVariables>;
}
export const getProjectRef: GetProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getProjectRef:
```typescript
const name = getProjectRef.operationName;
console.log(name);
```

### Variables
The `GetProject` query requires an argument of type `GetProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetProjectVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetProject` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetProjectData {
  project?: {
    title: string;
    status: string;
  };
}
```
### Using `GetProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getProject, GetProjectVariables } from '@dataconnect/generated';

// The `GetProject` query requires an argument of type `GetProjectVariables`:
const getProjectVars: GetProjectVariables = {
  id: ..., 
};

// Call the `getProject()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getProject(getProjectVars);
// Variables can be defined inline as well.
const { data } = await getProject({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getProject(dataConnect, getProjectVars);

console.log(data.project);

// Or, you can use the `Promise` API.
getProject(getProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project);
});
```

### Using `GetProject`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getProjectRef, GetProjectVariables } from '@dataconnect/generated';

// The `GetProject` query requires an argument of type `GetProjectVariables`:
const getProjectVars: GetProjectVariables = {
  id: ..., 
};

// Call the `getProjectRef()` function to get a reference to the query.
const ref = getProjectRef(getProjectVars);
// Variables can be defined inline as well.
const ref = getProjectRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getProjectRef(dataConnect, getProjectVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.project);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.project);
});
```

## ListProjects
You can execute the `ListProjects` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listProjects(options?: ExecuteQueryOptions): QueryPromise<ListProjectsData, undefined>;

interface ListProjectsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListProjectsData, undefined>;
}
export const listProjectsRef: ListProjectsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listProjects(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListProjectsData, undefined>;

interface ListProjectsRef {
  ...
  (dc: DataConnect): QueryRef<ListProjectsData, undefined>;
}
export const listProjectsRef: ListProjectsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listProjectsRef:
```typescript
const name = listProjectsRef.operationName;
console.log(name);
```

### Variables
The `ListProjects` query has no variables.
### Return Type
Recall that executing the `ListProjects` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListProjectsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListProjectsData {
  projects: ({
    title: string;
    repositoryUrl: string;
  })[];
}
```
### Using `ListProjects`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listProjects } from '@dataconnect/generated';


// Call the `listProjects()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listProjects();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listProjects(dataConnect);

console.log(data.projects);

// Or, you can use the `Promise` API.
listProjects().then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

### Using `ListProjects`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listProjectsRef } from '@dataconnect/generated';


// Call the `listProjectsRef()` function to get a reference to the query.
const ref = listProjectsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listProjectsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.projects);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

## GetProgressLog
You can execute the `GetProgressLog` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getProgressLog(vars: GetProgressLogVariables, options?: ExecuteQueryOptions): QueryPromise<GetProgressLogData, GetProgressLogVariables>;

interface GetProgressLogRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProgressLogVariables): QueryRef<GetProgressLogData, GetProgressLogVariables>;
}
export const getProgressLogRef: GetProgressLogRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getProgressLog(dc: DataConnect, vars: GetProgressLogVariables, options?: ExecuteQueryOptions): QueryPromise<GetProgressLogData, GetProgressLogVariables>;

interface GetProgressLogRef {
  ...
  (dc: DataConnect, vars: GetProgressLogVariables): QueryRef<GetProgressLogData, GetProgressLogVariables>;
}
export const getProgressLogRef: GetProgressLogRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getProgressLogRef:
```typescript
const name = getProgressLogRef.operationName;
console.log(name);
```

### Variables
The `GetProgressLog` query requires an argument of type `GetProgressLogVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetProgressLogVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetProgressLog` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetProgressLogData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetProgressLogData {
  progressLog?: {
    hoursSpent: number;
    timestamp: TimestampString;
  };
}
```
### Using `GetProgressLog`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getProgressLog, GetProgressLogVariables } from '@dataconnect/generated';

// The `GetProgressLog` query requires an argument of type `GetProgressLogVariables`:
const getProgressLogVars: GetProgressLogVariables = {
  id: ..., 
};

// Call the `getProgressLog()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getProgressLog(getProgressLogVars);
// Variables can be defined inline as well.
const { data } = await getProgressLog({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getProgressLog(dataConnect, getProgressLogVars);

console.log(data.progressLog);

// Or, you can use the `Promise` API.
getProgressLog(getProgressLogVars).then((response) => {
  const data = response.data;
  console.log(data.progressLog);
});
```

### Using `GetProgressLog`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getProgressLogRef, GetProgressLogVariables } from '@dataconnect/generated';

// The `GetProgressLog` query requires an argument of type `GetProgressLogVariables`:
const getProgressLogVars: GetProgressLogVariables = {
  id: ..., 
};

// Call the `getProgressLogRef()` function to get a reference to the query.
const ref = getProgressLogRef(getProgressLogVars);
// Variables can be defined inline as well.
const ref = getProgressLogRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getProgressLogRef(dataConnect, getProgressLogVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.progressLog);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.progressLog);
});
```

## ListMyProgressLogs
You can execute the `ListMyProgressLogs` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMyProgressLogs(options?: ExecuteQueryOptions): QueryPromise<ListMyProgressLogsData, undefined>;

interface ListMyProgressLogsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyProgressLogsData, undefined>;
}
export const listMyProgressLogsRef: ListMyProgressLogsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMyProgressLogs(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMyProgressLogsData, undefined>;

interface ListMyProgressLogsRef {
  ...
  (dc: DataConnect): QueryRef<ListMyProgressLogsData, undefined>;
}
export const listMyProgressLogsRef: ListMyProgressLogsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMyProgressLogsRef:
```typescript
const name = listMyProgressLogsRef.operationName;
console.log(name);
```

### Variables
The `ListMyProgressLogs` query has no variables.
### Return Type
Recall that executing the `ListMyProgressLogs` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMyProgressLogsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListMyProgressLogsData {
  progressLogs: ({
    hoursSpent: number;
    timestamp: TimestampString;
  })[];
}
```
### Using `ListMyProgressLogs`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMyProgressLogs } from '@dataconnect/generated';


// Call the `listMyProgressLogs()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMyProgressLogs();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMyProgressLogs(dataConnect);

console.log(data.progressLogs);

// Or, you can use the `Promise` API.
listMyProgressLogs().then((response) => {
  const data = response.data;
  console.log(data.progressLogs);
});
```

### Using `ListMyProgressLogs`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMyProgressLogsRef } from '@dataconnect/generated';


// Call the `listMyProgressLogsRef()` function to get a reference to the query.
const ref = listMyProgressLogsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMyProgressLogsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.progressLogs);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.progressLogs);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateUser
You can execute the `CreateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createUser(): MutationPromise<CreateUserData, undefined>;

interface CreateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
}
export const createUserRef: CreateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface CreateUserRef {
  ...
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
}
export const createUserRef: CreateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createUserRef:
```typescript
const name = createUserRef.operationName;
console.log(name);
```

### Variables
The `CreateUser` mutation has no variables.
### Return Type
Recall that executing the `CreateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateUserData {
  user_insert: User_Key;
}
```
### Using `CreateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createUser } from '@dataconnect/generated';


// Call the `createUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createUser(dataConnect);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createUser().then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createUserRef } from '@dataconnect/generated';


// Call the `createUserRef()` function to get a reference to the mutation.
const ref = createUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createUserRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## UpdateCurrentUser
You can execute the `UpdateCurrentUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateCurrentUser(): MutationPromise<UpdateCurrentUserData, undefined>;

interface UpdateCurrentUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateCurrentUserData, undefined>;
}
export const updateCurrentUserRef: UpdateCurrentUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateCurrentUser(dc: DataConnect): MutationPromise<UpdateCurrentUserData, undefined>;

interface UpdateCurrentUserRef {
  ...
  (dc: DataConnect): MutationRef<UpdateCurrentUserData, undefined>;
}
export const updateCurrentUserRef: UpdateCurrentUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateCurrentUserRef:
```typescript
const name = updateCurrentUserRef.operationName;
console.log(name);
```

### Variables
The `UpdateCurrentUser` mutation has no variables.
### Return Type
Recall that executing the `UpdateCurrentUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateCurrentUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateCurrentUserData {
  user_update?: User_Key | null;
}
```
### Using `UpdateCurrentUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateCurrentUser } from '@dataconnect/generated';


// Call the `updateCurrentUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateCurrentUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateCurrentUser(dataConnect);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateCurrentUser().then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateCurrentUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateCurrentUserRef } from '@dataconnect/generated';


// Call the `updateCurrentUserRef()` function to get a reference to the mutation.
const ref = updateCurrentUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateCurrentUserRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## DeleteCurrentUser
You can execute the `DeleteCurrentUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteCurrentUser(): MutationPromise<DeleteCurrentUserData, undefined>;

interface DeleteCurrentUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteCurrentUserData, undefined>;
}
export const deleteCurrentUserRef: DeleteCurrentUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteCurrentUser(dc: DataConnect): MutationPromise<DeleteCurrentUserData, undefined>;

interface DeleteCurrentUserRef {
  ...
  (dc: DataConnect): MutationRef<DeleteCurrentUserData, undefined>;
}
export const deleteCurrentUserRef: DeleteCurrentUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteCurrentUserRef:
```typescript
const name = deleteCurrentUserRef.operationName;
console.log(name);
```

### Variables
The `DeleteCurrentUser` mutation has no variables.
### Return Type
Recall that executing the `DeleteCurrentUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteCurrentUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteCurrentUserData {
  user_delete?: User_Key | null;
}
```
### Using `DeleteCurrentUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteCurrentUser } from '@dataconnect/generated';


// Call the `deleteCurrentUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteCurrentUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteCurrentUser(dataConnect);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
deleteCurrentUser().then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

### Using `DeleteCurrentUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteCurrentUserRef } from '@dataconnect/generated';


// Call the `deleteCurrentUserRef()` function to get a reference to the mutation.
const ref = deleteCurrentUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteCurrentUserRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

## CreateRoadmap
You can execute the `CreateRoadmap` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createRoadmap(): MutationPromise<CreateRoadmapData, undefined>;

interface CreateRoadmapRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateRoadmapData, undefined>;
}
export const createRoadmapRef: CreateRoadmapRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createRoadmap(dc: DataConnect): MutationPromise<CreateRoadmapData, undefined>;

interface CreateRoadmapRef {
  ...
  (dc: DataConnect): MutationRef<CreateRoadmapData, undefined>;
}
export const createRoadmapRef: CreateRoadmapRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createRoadmapRef:
```typescript
const name = createRoadmapRef.operationName;
console.log(name);
```

### Variables
The `CreateRoadmap` mutation has no variables.
### Return Type
Recall that executing the `CreateRoadmap` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateRoadmapData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateRoadmapData {
  roadmap_insert: Roadmap_Key;
}
```
### Using `CreateRoadmap`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createRoadmap } from '@dataconnect/generated';


// Call the `createRoadmap()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createRoadmap();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createRoadmap(dataConnect);

console.log(data.roadmap_insert);

// Or, you can use the `Promise` API.
createRoadmap().then((response) => {
  const data = response.data;
  console.log(data.roadmap_insert);
});
```

### Using `CreateRoadmap`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createRoadmapRef } from '@dataconnect/generated';


// Call the `createRoadmapRef()` function to get a reference to the mutation.
const ref = createRoadmapRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createRoadmapRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.roadmap_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.roadmap_insert);
});
```

## UpdateRoadmap
You can execute the `UpdateRoadmap` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateRoadmap(vars: UpdateRoadmapVariables): MutationPromise<UpdateRoadmapData, UpdateRoadmapVariables>;

interface UpdateRoadmapRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRoadmapVariables): MutationRef<UpdateRoadmapData, UpdateRoadmapVariables>;
}
export const updateRoadmapRef: UpdateRoadmapRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateRoadmap(dc: DataConnect, vars: UpdateRoadmapVariables): MutationPromise<UpdateRoadmapData, UpdateRoadmapVariables>;

interface UpdateRoadmapRef {
  ...
  (dc: DataConnect, vars: UpdateRoadmapVariables): MutationRef<UpdateRoadmapData, UpdateRoadmapVariables>;
}
export const updateRoadmapRef: UpdateRoadmapRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateRoadmapRef:
```typescript
const name = updateRoadmapRef.operationName;
console.log(name);
```

### Variables
The `UpdateRoadmap` mutation requires an argument of type `UpdateRoadmapVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateRoadmapVariables {
  id: UUIDString;
  title: string;
}
```
### Return Type
Recall that executing the `UpdateRoadmap` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateRoadmapData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateRoadmapData {
  roadmap_update?: Roadmap_Key | null;
}
```
### Using `UpdateRoadmap`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateRoadmap, UpdateRoadmapVariables } from '@dataconnect/generated';

// The `UpdateRoadmap` mutation requires an argument of type `UpdateRoadmapVariables`:
const updateRoadmapVars: UpdateRoadmapVariables = {
  id: ..., 
  title: ..., 
};

// Call the `updateRoadmap()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateRoadmap(updateRoadmapVars);
// Variables can be defined inline as well.
const { data } = await updateRoadmap({ id: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateRoadmap(dataConnect, updateRoadmapVars);

console.log(data.roadmap_update);

// Or, you can use the `Promise` API.
updateRoadmap(updateRoadmapVars).then((response) => {
  const data = response.data;
  console.log(data.roadmap_update);
});
```

### Using `UpdateRoadmap`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateRoadmapRef, UpdateRoadmapVariables } from '@dataconnect/generated';

// The `UpdateRoadmap` mutation requires an argument of type `UpdateRoadmapVariables`:
const updateRoadmapVars: UpdateRoadmapVariables = {
  id: ..., 
  title: ..., 
};

// Call the `updateRoadmapRef()` function to get a reference to the mutation.
const ref = updateRoadmapRef(updateRoadmapVars);
// Variables can be defined inline as well.
const ref = updateRoadmapRef({ id: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateRoadmapRef(dataConnect, updateRoadmapVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.roadmap_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.roadmap_update);
});
```

## DeleteRoadmap
You can execute the `DeleteRoadmap` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteRoadmap(vars: DeleteRoadmapVariables): MutationPromise<DeleteRoadmapData, DeleteRoadmapVariables>;

interface DeleteRoadmapRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteRoadmapVariables): MutationRef<DeleteRoadmapData, DeleteRoadmapVariables>;
}
export const deleteRoadmapRef: DeleteRoadmapRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteRoadmap(dc: DataConnect, vars: DeleteRoadmapVariables): MutationPromise<DeleteRoadmapData, DeleteRoadmapVariables>;

interface DeleteRoadmapRef {
  ...
  (dc: DataConnect, vars: DeleteRoadmapVariables): MutationRef<DeleteRoadmapData, DeleteRoadmapVariables>;
}
export const deleteRoadmapRef: DeleteRoadmapRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteRoadmapRef:
```typescript
const name = deleteRoadmapRef.operationName;
console.log(name);
```

### Variables
The `DeleteRoadmap` mutation requires an argument of type `DeleteRoadmapVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteRoadmapVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteRoadmap` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteRoadmapData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteRoadmapData {
  roadmap_delete?: Roadmap_Key | null;
}
```
### Using `DeleteRoadmap`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteRoadmap, DeleteRoadmapVariables } from '@dataconnect/generated';

// The `DeleteRoadmap` mutation requires an argument of type `DeleteRoadmapVariables`:
const deleteRoadmapVars: DeleteRoadmapVariables = {
  id: ..., 
};

// Call the `deleteRoadmap()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteRoadmap(deleteRoadmapVars);
// Variables can be defined inline as well.
const { data } = await deleteRoadmap({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteRoadmap(dataConnect, deleteRoadmapVars);

console.log(data.roadmap_delete);

// Or, you can use the `Promise` API.
deleteRoadmap(deleteRoadmapVars).then((response) => {
  const data = response.data;
  console.log(data.roadmap_delete);
});
```

### Using `DeleteRoadmap`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteRoadmapRef, DeleteRoadmapVariables } from '@dataconnect/generated';

// The `DeleteRoadmap` mutation requires an argument of type `DeleteRoadmapVariables`:
const deleteRoadmapVars: DeleteRoadmapVariables = {
  id: ..., 
};

// Call the `deleteRoadmapRef()` function to get a reference to the mutation.
const ref = deleteRoadmapRef(deleteRoadmapVars);
// Variables can be defined inline as well.
const ref = deleteRoadmapRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteRoadmapRef(dataConnect, deleteRoadmapVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.roadmap_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.roadmap_delete);
});
```

## CreateMilestone
You can execute the `CreateMilestone` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createMilestone(vars: CreateMilestoneVariables): MutationPromise<CreateMilestoneData, CreateMilestoneVariables>;

interface CreateMilestoneRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateMilestoneVariables): MutationRef<CreateMilestoneData, CreateMilestoneVariables>;
}
export const createMilestoneRef: CreateMilestoneRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createMilestone(dc: DataConnect, vars: CreateMilestoneVariables): MutationPromise<CreateMilestoneData, CreateMilestoneVariables>;

interface CreateMilestoneRef {
  ...
  (dc: DataConnect, vars: CreateMilestoneVariables): MutationRef<CreateMilestoneData, CreateMilestoneVariables>;
}
export const createMilestoneRef: CreateMilestoneRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createMilestoneRef:
```typescript
const name = createMilestoneRef.operationName;
console.log(name);
```

### Variables
The `CreateMilestone` mutation requires an argument of type `CreateMilestoneVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateMilestoneVariables {
  roadmapId: UUIDString;
  title: string;
}
```
### Return Type
Recall that executing the `CreateMilestone` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateMilestoneData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateMilestoneData {
  milestone_insert: Milestone_Key;
}
```
### Using `CreateMilestone`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createMilestone, CreateMilestoneVariables } from '@dataconnect/generated';

// The `CreateMilestone` mutation requires an argument of type `CreateMilestoneVariables`:
const createMilestoneVars: CreateMilestoneVariables = {
  roadmapId: ..., 
  title: ..., 
};

// Call the `createMilestone()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createMilestone(createMilestoneVars);
// Variables can be defined inline as well.
const { data } = await createMilestone({ roadmapId: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createMilestone(dataConnect, createMilestoneVars);

console.log(data.milestone_insert);

// Or, you can use the `Promise` API.
createMilestone(createMilestoneVars).then((response) => {
  const data = response.data;
  console.log(data.milestone_insert);
});
```

### Using `CreateMilestone`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createMilestoneRef, CreateMilestoneVariables } from '@dataconnect/generated';

// The `CreateMilestone` mutation requires an argument of type `CreateMilestoneVariables`:
const createMilestoneVars: CreateMilestoneVariables = {
  roadmapId: ..., 
  title: ..., 
};

// Call the `createMilestoneRef()` function to get a reference to the mutation.
const ref = createMilestoneRef(createMilestoneVars);
// Variables can be defined inline as well.
const ref = createMilestoneRef({ roadmapId: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createMilestoneRef(dataConnect, createMilestoneVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.milestone_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.milestone_insert);
});
```

## UpdateMilestone
You can execute the `UpdateMilestone` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateMilestone(vars: UpdateMilestoneVariables): MutationPromise<UpdateMilestoneData, UpdateMilestoneVariables>;

interface UpdateMilestoneRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMilestoneVariables): MutationRef<UpdateMilestoneData, UpdateMilestoneVariables>;
}
export const updateMilestoneRef: UpdateMilestoneRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateMilestone(dc: DataConnect, vars: UpdateMilestoneVariables): MutationPromise<UpdateMilestoneData, UpdateMilestoneVariables>;

interface UpdateMilestoneRef {
  ...
  (dc: DataConnect, vars: UpdateMilestoneVariables): MutationRef<UpdateMilestoneData, UpdateMilestoneVariables>;
}
export const updateMilestoneRef: UpdateMilestoneRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateMilestoneRef:
```typescript
const name = updateMilestoneRef.operationName;
console.log(name);
```

### Variables
The `UpdateMilestone` mutation requires an argument of type `UpdateMilestoneVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateMilestoneVariables {
  id: UUIDString;
  status: string;
}
```
### Return Type
Recall that executing the `UpdateMilestone` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateMilestoneData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateMilestoneData {
  milestone_update?: Milestone_Key | null;
}
```
### Using `UpdateMilestone`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateMilestone, UpdateMilestoneVariables } from '@dataconnect/generated';

// The `UpdateMilestone` mutation requires an argument of type `UpdateMilestoneVariables`:
const updateMilestoneVars: UpdateMilestoneVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateMilestone()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateMilestone(updateMilestoneVars);
// Variables can be defined inline as well.
const { data } = await updateMilestone({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateMilestone(dataConnect, updateMilestoneVars);

console.log(data.milestone_update);

// Or, you can use the `Promise` API.
updateMilestone(updateMilestoneVars).then((response) => {
  const data = response.data;
  console.log(data.milestone_update);
});
```

### Using `UpdateMilestone`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateMilestoneRef, UpdateMilestoneVariables } from '@dataconnect/generated';

// The `UpdateMilestone` mutation requires an argument of type `UpdateMilestoneVariables`:
const updateMilestoneVars: UpdateMilestoneVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateMilestoneRef()` function to get a reference to the mutation.
const ref = updateMilestoneRef(updateMilestoneVars);
// Variables can be defined inline as well.
const ref = updateMilestoneRef({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateMilestoneRef(dataConnect, updateMilestoneVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.milestone_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.milestone_update);
});
```

## DeleteMilestone
You can execute the `DeleteMilestone` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteMilestone(vars: DeleteMilestoneVariables): MutationPromise<DeleteMilestoneData, DeleteMilestoneVariables>;

interface DeleteMilestoneRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMilestoneVariables): MutationRef<DeleteMilestoneData, DeleteMilestoneVariables>;
}
export const deleteMilestoneRef: DeleteMilestoneRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteMilestone(dc: DataConnect, vars: DeleteMilestoneVariables): MutationPromise<DeleteMilestoneData, DeleteMilestoneVariables>;

interface DeleteMilestoneRef {
  ...
  (dc: DataConnect, vars: DeleteMilestoneVariables): MutationRef<DeleteMilestoneData, DeleteMilestoneVariables>;
}
export const deleteMilestoneRef: DeleteMilestoneRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteMilestoneRef:
```typescript
const name = deleteMilestoneRef.operationName;
console.log(name);
```

### Variables
The `DeleteMilestone` mutation requires an argument of type `DeleteMilestoneVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteMilestoneVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteMilestone` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteMilestoneData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteMilestoneData {
  milestone_delete?: Milestone_Key | null;
}
```
### Using `DeleteMilestone`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteMilestone, DeleteMilestoneVariables } from '@dataconnect/generated';

// The `DeleteMilestone` mutation requires an argument of type `DeleteMilestoneVariables`:
const deleteMilestoneVars: DeleteMilestoneVariables = {
  id: ..., 
};

// Call the `deleteMilestone()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteMilestone(deleteMilestoneVars);
// Variables can be defined inline as well.
const { data } = await deleteMilestone({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteMilestone(dataConnect, deleteMilestoneVars);

console.log(data.milestone_delete);

// Or, you can use the `Promise` API.
deleteMilestone(deleteMilestoneVars).then((response) => {
  const data = response.data;
  console.log(data.milestone_delete);
});
```

### Using `DeleteMilestone`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteMilestoneRef, DeleteMilestoneVariables } from '@dataconnect/generated';

// The `DeleteMilestone` mutation requires an argument of type `DeleteMilestoneVariables`:
const deleteMilestoneVars: DeleteMilestoneVariables = {
  id: ..., 
};

// Call the `deleteMilestoneRef()` function to get a reference to the mutation.
const ref = deleteMilestoneRef(deleteMilestoneVars);
// Variables can be defined inline as well.
const ref = deleteMilestoneRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteMilestoneRef(dataConnect, deleteMilestoneVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.milestone_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.milestone_delete);
});
```

## CreateTask
You can execute the `CreateTask` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createTask(vars: CreateTaskVariables): MutationPromise<CreateTaskData, CreateTaskVariables>;

interface CreateTaskRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTaskVariables): MutationRef<CreateTaskData, CreateTaskVariables>;
}
export const createTaskRef: CreateTaskRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTask(dc: DataConnect, vars: CreateTaskVariables): MutationPromise<CreateTaskData, CreateTaskVariables>;

interface CreateTaskRef {
  ...
  (dc: DataConnect, vars: CreateTaskVariables): MutationRef<CreateTaskData, CreateTaskVariables>;
}
export const createTaskRef: CreateTaskRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTaskRef:
```typescript
const name = createTaskRef.operationName;
console.log(name);
```

### Variables
The `CreateTask` mutation requires an argument of type `CreateTaskVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTaskVariables {
  milestoneId: UUIDString;
  title: string;
}
```
### Return Type
Recall that executing the `CreateTask` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTaskData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTaskData {
  task_insert: Task_Key;
}
```
### Using `CreateTask`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTask, CreateTaskVariables } from '@dataconnect/generated';

// The `CreateTask` mutation requires an argument of type `CreateTaskVariables`:
const createTaskVars: CreateTaskVariables = {
  milestoneId: ..., 
  title: ..., 
};

// Call the `createTask()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTask(createTaskVars);
// Variables can be defined inline as well.
const { data } = await createTask({ milestoneId: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTask(dataConnect, createTaskVars);

console.log(data.task_insert);

// Or, you can use the `Promise` API.
createTask(createTaskVars).then((response) => {
  const data = response.data;
  console.log(data.task_insert);
});
```

### Using `CreateTask`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTaskRef, CreateTaskVariables } from '@dataconnect/generated';

// The `CreateTask` mutation requires an argument of type `CreateTaskVariables`:
const createTaskVars: CreateTaskVariables = {
  milestoneId: ..., 
  title: ..., 
};

// Call the `createTaskRef()` function to get a reference to the mutation.
const ref = createTaskRef(createTaskVars);
// Variables can be defined inline as well.
const ref = createTaskRef({ milestoneId: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTaskRef(dataConnect, createTaskVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.task_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.task_insert);
});
```

## UpdateTask
You can execute the `UpdateTask` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTask(vars: UpdateTaskVariables): MutationPromise<UpdateTaskData, UpdateTaskVariables>;

interface UpdateTaskRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTaskVariables): MutationRef<UpdateTaskData, UpdateTaskVariables>;
}
export const updateTaskRef: UpdateTaskRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTask(dc: DataConnect, vars: UpdateTaskVariables): MutationPromise<UpdateTaskData, UpdateTaskVariables>;

interface UpdateTaskRef {
  ...
  (dc: DataConnect, vars: UpdateTaskVariables): MutationRef<UpdateTaskData, UpdateTaskVariables>;
}
export const updateTaskRef: UpdateTaskRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTaskRef:
```typescript
const name = updateTaskRef.operationName;
console.log(name);
```

### Variables
The `UpdateTask` mutation requires an argument of type `UpdateTaskVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTaskVariables {
  id: UUIDString;
  isCompleted: boolean;
}
```
### Return Type
Recall that executing the `UpdateTask` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTaskData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTaskData {
  task_update?: Task_Key | null;
}
```
### Using `UpdateTask`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTask, UpdateTaskVariables } from '@dataconnect/generated';

// The `UpdateTask` mutation requires an argument of type `UpdateTaskVariables`:
const updateTaskVars: UpdateTaskVariables = {
  id: ..., 
  isCompleted: ..., 
};

// Call the `updateTask()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTask(updateTaskVars);
// Variables can be defined inline as well.
const { data } = await updateTask({ id: ..., isCompleted: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTask(dataConnect, updateTaskVars);

console.log(data.task_update);

// Or, you can use the `Promise` API.
updateTask(updateTaskVars).then((response) => {
  const data = response.data;
  console.log(data.task_update);
});
```

### Using `UpdateTask`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTaskRef, UpdateTaskVariables } from '@dataconnect/generated';

// The `UpdateTask` mutation requires an argument of type `UpdateTaskVariables`:
const updateTaskVars: UpdateTaskVariables = {
  id: ..., 
  isCompleted: ..., 
};

// Call the `updateTaskRef()` function to get a reference to the mutation.
const ref = updateTaskRef(updateTaskVars);
// Variables can be defined inline as well.
const ref = updateTaskRef({ id: ..., isCompleted: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTaskRef(dataConnect, updateTaskVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.task_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.task_update);
});
```

## DeleteTask
You can execute the `DeleteTask` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteTask(vars: DeleteTaskVariables): MutationPromise<DeleteTaskData, DeleteTaskVariables>;

interface DeleteTaskRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTaskVariables): MutationRef<DeleteTaskData, DeleteTaskVariables>;
}
export const deleteTaskRef: DeleteTaskRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteTask(dc: DataConnect, vars: DeleteTaskVariables): MutationPromise<DeleteTaskData, DeleteTaskVariables>;

interface DeleteTaskRef {
  ...
  (dc: DataConnect, vars: DeleteTaskVariables): MutationRef<DeleteTaskData, DeleteTaskVariables>;
}
export const deleteTaskRef: DeleteTaskRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteTaskRef:
```typescript
const name = deleteTaskRef.operationName;
console.log(name);
```

### Variables
The `DeleteTask` mutation requires an argument of type `DeleteTaskVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteTaskVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteTask` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteTaskData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteTaskData {
  task_delete?: Task_Key | null;
}
```
### Using `DeleteTask`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteTask, DeleteTaskVariables } from '@dataconnect/generated';

// The `DeleteTask` mutation requires an argument of type `DeleteTaskVariables`:
const deleteTaskVars: DeleteTaskVariables = {
  id: ..., 
};

// Call the `deleteTask()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteTask(deleteTaskVars);
// Variables can be defined inline as well.
const { data } = await deleteTask({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteTask(dataConnect, deleteTaskVars);

console.log(data.task_delete);

// Or, you can use the `Promise` API.
deleteTask(deleteTaskVars).then((response) => {
  const data = response.data;
  console.log(data.task_delete);
});
```

### Using `DeleteTask`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteTaskRef, DeleteTaskVariables } from '@dataconnect/generated';

// The `DeleteTask` mutation requires an argument of type `DeleteTaskVariables`:
const deleteTaskVars: DeleteTaskVariables = {
  id: ..., 
};

// Call the `deleteTaskRef()` function to get a reference to the mutation.
const ref = deleteTaskRef(deleteTaskVars);
// Variables can be defined inline as well.
const ref = deleteTaskRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteTaskRef(dataConnect, deleteTaskVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.task_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.task_delete);
});
```

## CreateProject
You can execute the `CreateProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createProject(vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
}
export const createProjectRef: CreateProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createProject(dc: DataConnect, vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateProjectRef {
  ...
  (dc: DataConnect, vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
}
export const createProjectRef: CreateProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createProjectRef:
```typescript
const name = createProjectRef.operationName;
console.log(name);
```

### Variables
The `CreateProject` mutation requires an argument of type `CreateProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateProjectVariables {
  title: string;
}
```
### Return Type
Recall that executing the `CreateProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateProjectData {
  project_insert: Project_Key;
}
```
### Using `CreateProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createProject, CreateProjectVariables } from '@dataconnect/generated';

// The `CreateProject` mutation requires an argument of type `CreateProjectVariables`:
const createProjectVars: CreateProjectVariables = {
  title: ..., 
};

// Call the `createProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createProject(createProjectVars);
// Variables can be defined inline as well.
const { data } = await createProject({ title: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createProject(dataConnect, createProjectVars);

console.log(data.project_insert);

// Or, you can use the `Promise` API.
createProject(createProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_insert);
});
```

### Using `CreateProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createProjectRef, CreateProjectVariables } from '@dataconnect/generated';

// The `CreateProject` mutation requires an argument of type `CreateProjectVariables`:
const createProjectVars: CreateProjectVariables = {
  title: ..., 
};

// Call the `createProjectRef()` function to get a reference to the mutation.
const ref = createProjectRef(createProjectVars);
// Variables can be defined inline as well.
const ref = createProjectRef({ title: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createProjectRef(dataConnect, createProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_insert);
});
```

## UpdateProject
You can execute the `UpdateProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateProject(vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;

interface UpdateProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
}
export const updateProjectRef: UpdateProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateProject(dc: DataConnect, vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;

interface UpdateProjectRef {
  ...
  (dc: DataConnect, vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
}
export const updateProjectRef: UpdateProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateProjectRef:
```typescript
const name = updateProjectRef.operationName;
console.log(name);
```

### Variables
The `UpdateProject` mutation requires an argument of type `UpdateProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateProjectVariables {
  id: UUIDString;
  status: string;
}
```
### Return Type
Recall that executing the `UpdateProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateProjectData {
  project_update?: Project_Key | null;
}
```
### Using `UpdateProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateProject, UpdateProjectVariables } from '@dataconnect/generated';

// The `UpdateProject` mutation requires an argument of type `UpdateProjectVariables`:
const updateProjectVars: UpdateProjectVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateProject(updateProjectVars);
// Variables can be defined inline as well.
const { data } = await updateProject({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateProject(dataConnect, updateProjectVars);

console.log(data.project_update);

// Or, you can use the `Promise` API.
updateProject(updateProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_update);
});
```

### Using `UpdateProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateProjectRef, UpdateProjectVariables } from '@dataconnect/generated';

// The `UpdateProject` mutation requires an argument of type `UpdateProjectVariables`:
const updateProjectVars: UpdateProjectVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateProjectRef()` function to get a reference to the mutation.
const ref = updateProjectRef(updateProjectVars);
// Variables can be defined inline as well.
const ref = updateProjectRef({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateProjectRef(dataConnect, updateProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_update);
});
```

## DeleteProject
You can execute the `DeleteProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteProject(vars: DeleteProjectVariables): MutationPromise<DeleteProjectData, DeleteProjectVariables>;

interface DeleteProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProjectVariables): MutationRef<DeleteProjectData, DeleteProjectVariables>;
}
export const deleteProjectRef: DeleteProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteProject(dc: DataConnect, vars: DeleteProjectVariables): MutationPromise<DeleteProjectData, DeleteProjectVariables>;

interface DeleteProjectRef {
  ...
  (dc: DataConnect, vars: DeleteProjectVariables): MutationRef<DeleteProjectData, DeleteProjectVariables>;
}
export const deleteProjectRef: DeleteProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteProjectRef:
```typescript
const name = deleteProjectRef.operationName;
console.log(name);
```

### Variables
The `DeleteProject` mutation requires an argument of type `DeleteProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteProjectVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteProjectData {
  project_delete?: Project_Key | null;
}
```
### Using `DeleteProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteProject, DeleteProjectVariables } from '@dataconnect/generated';

// The `DeleteProject` mutation requires an argument of type `DeleteProjectVariables`:
const deleteProjectVars: DeleteProjectVariables = {
  id: ..., 
};

// Call the `deleteProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteProject(deleteProjectVars);
// Variables can be defined inline as well.
const { data } = await deleteProject({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteProject(dataConnect, deleteProjectVars);

console.log(data.project_delete);

// Or, you can use the `Promise` API.
deleteProject(deleteProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_delete);
});
```

### Using `DeleteProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteProjectRef, DeleteProjectVariables } from '@dataconnect/generated';

// The `DeleteProject` mutation requires an argument of type `DeleteProjectVariables`:
const deleteProjectVars: DeleteProjectVariables = {
  id: ..., 
};

// Call the `deleteProjectRef()` function to get a reference to the mutation.
const ref = deleteProjectRef(deleteProjectVars);
// Variables can be defined inline as well.
const ref = deleteProjectRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteProjectRef(dataConnect, deleteProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_delete);
});
```

## CreateProgressLog
You can execute the `CreateProgressLog` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createProgressLog(vars: CreateProgressLogVariables): MutationPromise<CreateProgressLogData, CreateProgressLogVariables>;

interface CreateProgressLogRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProgressLogVariables): MutationRef<CreateProgressLogData, CreateProgressLogVariables>;
}
export const createProgressLogRef: CreateProgressLogRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createProgressLog(dc: DataConnect, vars: CreateProgressLogVariables): MutationPromise<CreateProgressLogData, CreateProgressLogVariables>;

interface CreateProgressLogRef {
  ...
  (dc: DataConnect, vars: CreateProgressLogVariables): MutationRef<CreateProgressLogData, CreateProgressLogVariables>;
}
export const createProgressLogRef: CreateProgressLogRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createProgressLogRef:
```typescript
const name = createProgressLogRef.operationName;
console.log(name);
```

### Variables
The `CreateProgressLog` mutation requires an argument of type `CreateProgressLogVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateProgressLogVariables {
  milestoneId: UUIDString;
  hours: number;
}
```
### Return Type
Recall that executing the `CreateProgressLog` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateProgressLogData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateProgressLogData {
  progressLog_insert: ProgressLog_Key;
}
```
### Using `CreateProgressLog`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createProgressLog, CreateProgressLogVariables } from '@dataconnect/generated';

// The `CreateProgressLog` mutation requires an argument of type `CreateProgressLogVariables`:
const createProgressLogVars: CreateProgressLogVariables = {
  milestoneId: ..., 
  hours: ..., 
};

// Call the `createProgressLog()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createProgressLog(createProgressLogVars);
// Variables can be defined inline as well.
const { data } = await createProgressLog({ milestoneId: ..., hours: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createProgressLog(dataConnect, createProgressLogVars);

console.log(data.progressLog_insert);

// Or, you can use the `Promise` API.
createProgressLog(createProgressLogVars).then((response) => {
  const data = response.data;
  console.log(data.progressLog_insert);
});
```

### Using `CreateProgressLog`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createProgressLogRef, CreateProgressLogVariables } from '@dataconnect/generated';

// The `CreateProgressLog` mutation requires an argument of type `CreateProgressLogVariables`:
const createProgressLogVars: CreateProgressLogVariables = {
  milestoneId: ..., 
  hours: ..., 
};

// Call the `createProgressLogRef()` function to get a reference to the mutation.
const ref = createProgressLogRef(createProgressLogVars);
// Variables can be defined inline as well.
const ref = createProgressLogRef({ milestoneId: ..., hours: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createProgressLogRef(dataConnect, createProgressLogVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.progressLog_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.progressLog_insert);
});
```

## UpdateProgressLog
You can execute the `UpdateProgressLog` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateProgressLog(vars: UpdateProgressLogVariables): MutationPromise<UpdateProgressLogData, UpdateProgressLogVariables>;

interface UpdateProgressLogRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProgressLogVariables): MutationRef<UpdateProgressLogData, UpdateProgressLogVariables>;
}
export const updateProgressLogRef: UpdateProgressLogRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateProgressLog(dc: DataConnect, vars: UpdateProgressLogVariables): MutationPromise<UpdateProgressLogData, UpdateProgressLogVariables>;

interface UpdateProgressLogRef {
  ...
  (dc: DataConnect, vars: UpdateProgressLogVariables): MutationRef<UpdateProgressLogData, UpdateProgressLogVariables>;
}
export const updateProgressLogRef: UpdateProgressLogRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateProgressLogRef:
```typescript
const name = updateProgressLogRef.operationName;
console.log(name);
```

### Variables
The `UpdateProgressLog` mutation requires an argument of type `UpdateProgressLogVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateProgressLogVariables {
  id: UUIDString;
  hours: number;
}
```
### Return Type
Recall that executing the `UpdateProgressLog` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateProgressLogData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateProgressLogData {
  progressLog_update?: ProgressLog_Key | null;
}
```
### Using `UpdateProgressLog`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateProgressLog, UpdateProgressLogVariables } from '@dataconnect/generated';

// The `UpdateProgressLog` mutation requires an argument of type `UpdateProgressLogVariables`:
const updateProgressLogVars: UpdateProgressLogVariables = {
  id: ..., 
  hours: ..., 
};

// Call the `updateProgressLog()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateProgressLog(updateProgressLogVars);
// Variables can be defined inline as well.
const { data } = await updateProgressLog({ id: ..., hours: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateProgressLog(dataConnect, updateProgressLogVars);

console.log(data.progressLog_update);

// Or, you can use the `Promise` API.
updateProgressLog(updateProgressLogVars).then((response) => {
  const data = response.data;
  console.log(data.progressLog_update);
});
```

### Using `UpdateProgressLog`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateProgressLogRef, UpdateProgressLogVariables } from '@dataconnect/generated';

// The `UpdateProgressLog` mutation requires an argument of type `UpdateProgressLogVariables`:
const updateProgressLogVars: UpdateProgressLogVariables = {
  id: ..., 
  hours: ..., 
};

// Call the `updateProgressLogRef()` function to get a reference to the mutation.
const ref = updateProgressLogRef(updateProgressLogVars);
// Variables can be defined inline as well.
const ref = updateProgressLogRef({ id: ..., hours: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateProgressLogRef(dataConnect, updateProgressLogVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.progressLog_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.progressLog_update);
});
```

## DeleteProgressLog
You can execute the `DeleteProgressLog` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteProgressLog(vars: DeleteProgressLogVariables): MutationPromise<DeleteProgressLogData, DeleteProgressLogVariables>;

interface DeleteProgressLogRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProgressLogVariables): MutationRef<DeleteProgressLogData, DeleteProgressLogVariables>;
}
export const deleteProgressLogRef: DeleteProgressLogRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteProgressLog(dc: DataConnect, vars: DeleteProgressLogVariables): MutationPromise<DeleteProgressLogData, DeleteProgressLogVariables>;

interface DeleteProgressLogRef {
  ...
  (dc: DataConnect, vars: DeleteProgressLogVariables): MutationRef<DeleteProgressLogData, DeleteProgressLogVariables>;
}
export const deleteProgressLogRef: DeleteProgressLogRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteProgressLogRef:
```typescript
const name = deleteProgressLogRef.operationName;
console.log(name);
```

### Variables
The `DeleteProgressLog` mutation requires an argument of type `DeleteProgressLogVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteProgressLogVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteProgressLog` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteProgressLogData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteProgressLogData {
  progressLog_delete?: ProgressLog_Key | null;
}
```
### Using `DeleteProgressLog`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteProgressLog, DeleteProgressLogVariables } from '@dataconnect/generated';

// The `DeleteProgressLog` mutation requires an argument of type `DeleteProgressLogVariables`:
const deleteProgressLogVars: DeleteProgressLogVariables = {
  id: ..., 
};

// Call the `deleteProgressLog()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteProgressLog(deleteProgressLogVars);
// Variables can be defined inline as well.
const { data } = await deleteProgressLog({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteProgressLog(dataConnect, deleteProgressLogVars);

console.log(data.progressLog_delete);

// Or, you can use the `Promise` API.
deleteProgressLog(deleteProgressLogVars).then((response) => {
  const data = response.data;
  console.log(data.progressLog_delete);
});
```

### Using `DeleteProgressLog`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteProgressLogRef, DeleteProgressLogVariables } from '@dataconnect/generated';

// The `DeleteProgressLog` mutation requires an argument of type `DeleteProgressLogVariables`:
const deleteProgressLogVars: DeleteProgressLogVariables = {
  id: ..., 
};

// Call the `deleteProgressLogRef()` function to get a reference to the mutation.
const ref = deleteProgressLogRef(deleteProgressLogVars);
// Variables can be defined inline as well.
const ref = deleteProgressLogRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteProgressLogRef(dataConnect, deleteProgressLogVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.progressLog_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.progressLog_delete);
});
```

