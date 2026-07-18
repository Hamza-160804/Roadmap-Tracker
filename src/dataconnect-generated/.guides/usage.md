# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useCreateUser, useUpdateCurrentUser, useDeleteCurrentUser, useGetCurrentUser, useListAllUsers, useCreateRoadmap, useUpdateRoadmap, useDeleteRoadmap, useGetRoadmap, useListRoadmaps } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useCreateUser();

const { data, isPending, isSuccess, isError, error } = useUpdateCurrentUser();

const { data, isPending, isSuccess, isError, error } = useDeleteCurrentUser();

const { data, isPending, isSuccess, isError, error } = useGetCurrentUser();

const { data, isPending, isSuccess, isError, error } = useListAllUsers();

const { data, isPending, isSuccess, isError, error } = useCreateRoadmap();

const { data, isPending, isSuccess, isError, error } = useUpdateRoadmap(updateRoadmapVars);

const { data, isPending, isSuccess, isError, error } = useDeleteRoadmap(deleteRoadmapVars);

const { data, isPending, isSuccess, isError, error } = useGetRoadmap(getRoadmapVars);

const { data, isPending, isSuccess, isError, error } = useListRoadmaps();

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createUser, updateCurrentUser, deleteCurrentUser, getCurrentUser, listAllUsers, createRoadmap, updateRoadmap, deleteRoadmap, getRoadmap, listRoadmaps } from '@dataconnect/generated';


// Operation CreateUser: 
const { data } = await CreateUser(dataConnect);

// Operation UpdateCurrentUser: 
const { data } = await UpdateCurrentUser(dataConnect);

// Operation DeleteCurrentUser: 
const { data } = await DeleteCurrentUser(dataConnect);

// Operation GetCurrentUser: 
const { data } = await GetCurrentUser(dataConnect);

// Operation ListAllUsers: 
const { data } = await ListAllUsers(dataConnect);

// Operation CreateRoadmap: 
const { data } = await CreateRoadmap(dataConnect);

// Operation UpdateRoadmap:  For variables, look at type UpdateRoadmapVars in ../index.d.ts
const { data } = await UpdateRoadmap(dataConnect, updateRoadmapVars);

// Operation DeleteRoadmap:  For variables, look at type DeleteRoadmapVars in ../index.d.ts
const { data } = await DeleteRoadmap(dataConnect, deleteRoadmapVars);

// Operation GetRoadmap:  For variables, look at type GetRoadmapVars in ../index.d.ts
const { data } = await GetRoadmap(dataConnect, getRoadmapVars);

// Operation ListRoadmaps: 
const { data } = await ListRoadmaps(dataConnect);


```