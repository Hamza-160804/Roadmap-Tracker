import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateMilestoneData {
  milestone_insert: Milestone_Key;
}

export interface CreateMilestoneVariables {
  roadmapId: UUIDString;
  title: string;
}

export interface CreateProgressLogData {
  progressLog_insert: ProgressLog_Key;
}

export interface CreateProgressLogVariables {
  milestoneId: UUIDString;
  hours: number;
}

export interface CreateProjectData {
  project_insert: Project_Key;
}

export interface CreateProjectVariables {
  title: string;
}

export interface CreateRoadmapData {
  roadmap_insert: Roadmap_Key;
}

export interface CreateTaskData {
  task_insert: Task_Key;
}

export interface CreateTaskVariables {
  milestoneId: UUIDString;
  title: string;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface DeleteCurrentUserData {
  user_delete?: User_Key | null;
}

export interface DeleteMilestoneData {
  milestone_delete?: Milestone_Key | null;
}

export interface DeleteMilestoneVariables {
  id: UUIDString;
}

export interface DeleteProgressLogData {
  progressLog_delete?: ProgressLog_Key | null;
}

export interface DeleteProgressLogVariables {
  id: UUIDString;
}

export interface DeleteProjectData {
  project_delete?: Project_Key | null;
}

export interface DeleteProjectVariables {
  id: UUIDString;
}

export interface DeleteRoadmapData {
  roadmap_delete?: Roadmap_Key | null;
}

export interface DeleteRoadmapVariables {
  id: UUIDString;
}

export interface DeleteTaskData {
  task_delete?: Task_Key | null;
}

export interface DeleteTaskVariables {
  id: UUIDString;
}

export interface GetCurrentUserData {
  user?: {
    email: string;
    displayName: string;
    bio?: string | null;
  };
}

export interface GetMilestoneData {
  milestone?: {
    title: string;
    status: string;
  };
}

export interface GetMilestoneVariables {
  id: UUIDString;
}

export interface GetProgressLogData {
  progressLog?: {
    hoursSpent: number;
    timestamp: TimestampString;
  };
}

export interface GetProgressLogVariables {
  id: UUIDString;
}

export interface GetProjectData {
  project?: {
    title: string;
    status: string;
  };
}

export interface GetProjectVariables {
  id: UUIDString;
}

export interface GetRoadmapData {
  roadmap?: {
    title: string;
    description?: string | null;
  };
}

export interface GetRoadmapVariables {
  id: UUIDString;
}

export interface GetTaskData {
  task?: {
    title: string;
    isCompleted: boolean;
  };
}

export interface GetTaskVariables {
  id: UUIDString;
}

export interface ListAllUsersData {
  users: ({
    displayName: string;
    avatarUrl?: string | null;
  })[];
}

export interface ListMilestonesData {
  milestones: ({
    title: string;
  })[];
}

export interface ListMilestonesVariables {
  roadmapId: UUIDString;
}

export interface ListMyProgressLogsData {
  progressLogs: ({
    hoursSpent: number;
    timestamp: TimestampString;
  })[];
}

export interface ListProjectsData {
  projects: ({
    title: string;
    repositoryUrl: string;
  })[];
}

export interface ListRoadmapsData {
  roadmaps: ({
    title: string;
  })[];
}

export interface ListTasksData {
  tasks: ({
    title: string;
  })[];
}

export interface ListTasksVariables {
  milestoneId: UUIDString;
}

export interface Milestone_Key {
  id: UUIDString;
  __typename?: 'Milestone_Key';
}

export interface ProgressLog_Key {
  id: UUIDString;
  __typename?: 'ProgressLog_Key';
}

export interface Project_Key {
  id: UUIDString;
  __typename?: 'Project_Key';
}

export interface Roadmap_Key {
  id: UUIDString;
  __typename?: 'Roadmap_Key';
}

export interface Task_Key {
  id: UUIDString;
  __typename?: 'Task_Key';
}

export interface UpdateCurrentUserData {
  user_update?: User_Key | null;
}

export interface UpdateMilestoneData {
  milestone_update?: Milestone_Key | null;
}

export interface UpdateMilestoneVariables {
  id: UUIDString;
  status: string;
}

export interface UpdateProgressLogData {
  progressLog_update?: ProgressLog_Key | null;
}

export interface UpdateProgressLogVariables {
  id: UUIDString;
  hours: number;
}

export interface UpdateProjectData {
  project_update?: Project_Key | null;
}

export interface UpdateProjectVariables {
  id: UUIDString;
  status: string;
}

export interface UpdateRoadmapData {
  roadmap_update?: Roadmap_Key | null;
}

export interface UpdateRoadmapVariables {
  id: UUIDString;
  title: string;
}

export interface UpdateTaskData {
  task_update?: Task_Key | null;
}

export interface UpdateTaskVariables {
  id: UUIDString;
  isCompleted: boolean;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(): MutationPromise<CreateUserData, undefined>;
export function createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface UpdateCurrentUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateCurrentUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateCurrentUserData, undefined>;
  operationName: string;
}
export const updateCurrentUserRef: UpdateCurrentUserRef;

export function updateCurrentUser(): MutationPromise<UpdateCurrentUserData, undefined>;
export function updateCurrentUser(dc: DataConnect): MutationPromise<UpdateCurrentUserData, undefined>;

interface DeleteCurrentUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteCurrentUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteCurrentUserData, undefined>;
  operationName: string;
}
export const deleteCurrentUserRef: DeleteCurrentUserRef;

export function deleteCurrentUser(): MutationPromise<DeleteCurrentUserData, undefined>;
export function deleteCurrentUser(dc: DataConnect): MutationPromise<DeleteCurrentUserData, undefined>;

interface GetCurrentUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetCurrentUserData, undefined>;
  operationName: string;
}
export const getCurrentUserRef: GetCurrentUserRef;

export function getCurrentUser(options?: ExecuteQueryOptions): QueryPromise<GetCurrentUserData, undefined>;
export function getCurrentUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetCurrentUserData, undefined>;

interface ListAllUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllUsersData, undefined>;
  operationName: string;
}
export const listAllUsersRef: ListAllUsersRef;

export function listAllUsers(options?: ExecuteQueryOptions): QueryPromise<ListAllUsersData, undefined>;
export function listAllUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllUsersData, undefined>;

interface CreateRoadmapRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateRoadmapData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateRoadmapData, undefined>;
  operationName: string;
}
export const createRoadmapRef: CreateRoadmapRef;

export function createRoadmap(): MutationPromise<CreateRoadmapData, undefined>;
export function createRoadmap(dc: DataConnect): MutationPromise<CreateRoadmapData, undefined>;

interface UpdateRoadmapRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRoadmapVariables): MutationRef<UpdateRoadmapData, UpdateRoadmapVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateRoadmapVariables): MutationRef<UpdateRoadmapData, UpdateRoadmapVariables>;
  operationName: string;
}
export const updateRoadmapRef: UpdateRoadmapRef;

export function updateRoadmap(vars: UpdateRoadmapVariables): MutationPromise<UpdateRoadmapData, UpdateRoadmapVariables>;
export function updateRoadmap(dc: DataConnect, vars: UpdateRoadmapVariables): MutationPromise<UpdateRoadmapData, UpdateRoadmapVariables>;

interface DeleteRoadmapRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteRoadmapVariables): MutationRef<DeleteRoadmapData, DeleteRoadmapVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteRoadmapVariables): MutationRef<DeleteRoadmapData, DeleteRoadmapVariables>;
  operationName: string;
}
export const deleteRoadmapRef: DeleteRoadmapRef;

export function deleteRoadmap(vars: DeleteRoadmapVariables): MutationPromise<DeleteRoadmapData, DeleteRoadmapVariables>;
export function deleteRoadmap(dc: DataConnect, vars: DeleteRoadmapVariables): MutationPromise<DeleteRoadmapData, DeleteRoadmapVariables>;

interface GetRoadmapRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetRoadmapVariables): QueryRef<GetRoadmapData, GetRoadmapVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetRoadmapVariables): QueryRef<GetRoadmapData, GetRoadmapVariables>;
  operationName: string;
}
export const getRoadmapRef: GetRoadmapRef;

export function getRoadmap(vars: GetRoadmapVariables, options?: ExecuteQueryOptions): QueryPromise<GetRoadmapData, GetRoadmapVariables>;
export function getRoadmap(dc: DataConnect, vars: GetRoadmapVariables, options?: ExecuteQueryOptions): QueryPromise<GetRoadmapData, GetRoadmapVariables>;

interface ListRoadmapsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListRoadmapsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListRoadmapsData, undefined>;
  operationName: string;
}
export const listRoadmapsRef: ListRoadmapsRef;

export function listRoadmaps(options?: ExecuteQueryOptions): QueryPromise<ListRoadmapsData, undefined>;
export function listRoadmaps(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListRoadmapsData, undefined>;

interface CreateMilestoneRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateMilestoneVariables): MutationRef<CreateMilestoneData, CreateMilestoneVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateMilestoneVariables): MutationRef<CreateMilestoneData, CreateMilestoneVariables>;
  operationName: string;
}
export const createMilestoneRef: CreateMilestoneRef;

export function createMilestone(vars: CreateMilestoneVariables): MutationPromise<CreateMilestoneData, CreateMilestoneVariables>;
export function createMilestone(dc: DataConnect, vars: CreateMilestoneVariables): MutationPromise<CreateMilestoneData, CreateMilestoneVariables>;

interface UpdateMilestoneRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMilestoneVariables): MutationRef<UpdateMilestoneData, UpdateMilestoneVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateMilestoneVariables): MutationRef<UpdateMilestoneData, UpdateMilestoneVariables>;
  operationName: string;
}
export const updateMilestoneRef: UpdateMilestoneRef;

export function updateMilestone(vars: UpdateMilestoneVariables): MutationPromise<UpdateMilestoneData, UpdateMilestoneVariables>;
export function updateMilestone(dc: DataConnect, vars: UpdateMilestoneVariables): MutationPromise<UpdateMilestoneData, UpdateMilestoneVariables>;

interface DeleteMilestoneRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMilestoneVariables): MutationRef<DeleteMilestoneData, DeleteMilestoneVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteMilestoneVariables): MutationRef<DeleteMilestoneData, DeleteMilestoneVariables>;
  operationName: string;
}
export const deleteMilestoneRef: DeleteMilestoneRef;

export function deleteMilestone(vars: DeleteMilestoneVariables): MutationPromise<DeleteMilestoneData, DeleteMilestoneVariables>;
export function deleteMilestone(dc: DataConnect, vars: DeleteMilestoneVariables): MutationPromise<DeleteMilestoneData, DeleteMilestoneVariables>;

interface GetMilestoneRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMilestoneVariables): QueryRef<GetMilestoneData, GetMilestoneVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetMilestoneVariables): QueryRef<GetMilestoneData, GetMilestoneVariables>;
  operationName: string;
}
export const getMilestoneRef: GetMilestoneRef;

export function getMilestone(vars: GetMilestoneVariables, options?: ExecuteQueryOptions): QueryPromise<GetMilestoneData, GetMilestoneVariables>;
export function getMilestone(dc: DataConnect, vars: GetMilestoneVariables, options?: ExecuteQueryOptions): QueryPromise<GetMilestoneData, GetMilestoneVariables>;

interface ListMilestonesRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListMilestonesVariables): QueryRef<ListMilestonesData, ListMilestonesVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListMilestonesVariables): QueryRef<ListMilestonesData, ListMilestonesVariables>;
  operationName: string;
}
export const listMilestonesRef: ListMilestonesRef;

export function listMilestones(vars: ListMilestonesVariables, options?: ExecuteQueryOptions): QueryPromise<ListMilestonesData, ListMilestonesVariables>;
export function listMilestones(dc: DataConnect, vars: ListMilestonesVariables, options?: ExecuteQueryOptions): QueryPromise<ListMilestonesData, ListMilestonesVariables>;

interface CreateTaskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTaskVariables): MutationRef<CreateTaskData, CreateTaskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTaskVariables): MutationRef<CreateTaskData, CreateTaskVariables>;
  operationName: string;
}
export const createTaskRef: CreateTaskRef;

export function createTask(vars: CreateTaskVariables): MutationPromise<CreateTaskData, CreateTaskVariables>;
export function createTask(dc: DataConnect, vars: CreateTaskVariables): MutationPromise<CreateTaskData, CreateTaskVariables>;

interface UpdateTaskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTaskVariables): MutationRef<UpdateTaskData, UpdateTaskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTaskVariables): MutationRef<UpdateTaskData, UpdateTaskVariables>;
  operationName: string;
}
export const updateTaskRef: UpdateTaskRef;

export function updateTask(vars: UpdateTaskVariables): MutationPromise<UpdateTaskData, UpdateTaskVariables>;
export function updateTask(dc: DataConnect, vars: UpdateTaskVariables): MutationPromise<UpdateTaskData, UpdateTaskVariables>;

interface DeleteTaskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTaskVariables): MutationRef<DeleteTaskData, DeleteTaskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteTaskVariables): MutationRef<DeleteTaskData, DeleteTaskVariables>;
  operationName: string;
}
export const deleteTaskRef: DeleteTaskRef;

export function deleteTask(vars: DeleteTaskVariables): MutationPromise<DeleteTaskData, DeleteTaskVariables>;
export function deleteTask(dc: DataConnect, vars: DeleteTaskVariables): MutationPromise<DeleteTaskData, DeleteTaskVariables>;

interface GetTaskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTaskVariables): QueryRef<GetTaskData, GetTaskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetTaskVariables): QueryRef<GetTaskData, GetTaskVariables>;
  operationName: string;
}
export const getTaskRef: GetTaskRef;

export function getTask(vars: GetTaskVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskData, GetTaskVariables>;
export function getTask(dc: DataConnect, vars: GetTaskVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskData, GetTaskVariables>;

interface ListTasksRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTasksVariables): QueryRef<ListTasksData, ListTasksVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListTasksVariables): QueryRef<ListTasksData, ListTasksVariables>;
  operationName: string;
}
export const listTasksRef: ListTasksRef;

export function listTasks(vars: ListTasksVariables, options?: ExecuteQueryOptions): QueryPromise<ListTasksData, ListTasksVariables>;
export function listTasks(dc: DataConnect, vars: ListTasksVariables, options?: ExecuteQueryOptions): QueryPromise<ListTasksData, ListTasksVariables>;

interface CreateProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  operationName: string;
}
export const createProjectRef: CreateProjectRef;

export function createProject(vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;
export function createProject(dc: DataConnect, vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface UpdateProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
  operationName: string;
}
export const updateProjectRef: UpdateProjectRef;

export function updateProject(vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;
export function updateProject(dc: DataConnect, vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;

interface DeleteProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProjectVariables): MutationRef<DeleteProjectData, DeleteProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteProjectVariables): MutationRef<DeleteProjectData, DeleteProjectVariables>;
  operationName: string;
}
export const deleteProjectRef: DeleteProjectRef;

export function deleteProject(vars: DeleteProjectVariables): MutationPromise<DeleteProjectData, DeleteProjectVariables>;
export function deleteProject(dc: DataConnect, vars: DeleteProjectVariables): MutationPromise<DeleteProjectData, DeleteProjectVariables>;

interface GetProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProjectVariables): QueryRef<GetProjectData, GetProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetProjectVariables): QueryRef<GetProjectData, GetProjectVariables>;
  operationName: string;
}
export const getProjectRef: GetProjectRef;

export function getProject(vars: GetProjectVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectData, GetProjectVariables>;
export function getProject(dc: DataConnect, vars: GetProjectVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectData, GetProjectVariables>;

interface ListProjectsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListProjectsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListProjectsData, undefined>;
  operationName: string;
}
export const listProjectsRef: ListProjectsRef;

export function listProjects(options?: ExecuteQueryOptions): QueryPromise<ListProjectsData, undefined>;
export function listProjects(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListProjectsData, undefined>;

interface CreateProgressLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProgressLogVariables): MutationRef<CreateProgressLogData, CreateProgressLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateProgressLogVariables): MutationRef<CreateProgressLogData, CreateProgressLogVariables>;
  operationName: string;
}
export const createProgressLogRef: CreateProgressLogRef;

export function createProgressLog(vars: CreateProgressLogVariables): MutationPromise<CreateProgressLogData, CreateProgressLogVariables>;
export function createProgressLog(dc: DataConnect, vars: CreateProgressLogVariables): MutationPromise<CreateProgressLogData, CreateProgressLogVariables>;

interface UpdateProgressLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProgressLogVariables): MutationRef<UpdateProgressLogData, UpdateProgressLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateProgressLogVariables): MutationRef<UpdateProgressLogData, UpdateProgressLogVariables>;
  operationName: string;
}
export const updateProgressLogRef: UpdateProgressLogRef;

export function updateProgressLog(vars: UpdateProgressLogVariables): MutationPromise<UpdateProgressLogData, UpdateProgressLogVariables>;
export function updateProgressLog(dc: DataConnect, vars: UpdateProgressLogVariables): MutationPromise<UpdateProgressLogData, UpdateProgressLogVariables>;

interface DeleteProgressLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProgressLogVariables): MutationRef<DeleteProgressLogData, DeleteProgressLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteProgressLogVariables): MutationRef<DeleteProgressLogData, DeleteProgressLogVariables>;
  operationName: string;
}
export const deleteProgressLogRef: DeleteProgressLogRef;

export function deleteProgressLog(vars: DeleteProgressLogVariables): MutationPromise<DeleteProgressLogData, DeleteProgressLogVariables>;
export function deleteProgressLog(dc: DataConnect, vars: DeleteProgressLogVariables): MutationPromise<DeleteProgressLogData, DeleteProgressLogVariables>;

interface GetProgressLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProgressLogVariables): QueryRef<GetProgressLogData, GetProgressLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetProgressLogVariables): QueryRef<GetProgressLogData, GetProgressLogVariables>;
  operationName: string;
}
export const getProgressLogRef: GetProgressLogRef;

export function getProgressLog(vars: GetProgressLogVariables, options?: ExecuteQueryOptions): QueryPromise<GetProgressLogData, GetProgressLogVariables>;
export function getProgressLog(dc: DataConnect, vars: GetProgressLogVariables, options?: ExecuteQueryOptions): QueryPromise<GetProgressLogData, GetProgressLogVariables>;

interface ListMyProgressLogsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyProgressLogsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMyProgressLogsData, undefined>;
  operationName: string;
}
export const listMyProgressLogsRef: ListMyProgressLogsRef;

export function listMyProgressLogs(options?: ExecuteQueryOptions): QueryPromise<ListMyProgressLogsData, undefined>;
export function listMyProgressLogs(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMyProgressLogsData, undefined>;

