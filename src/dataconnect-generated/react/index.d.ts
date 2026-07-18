import { CreateUserData, UpdateCurrentUserData, DeleteCurrentUserData, GetCurrentUserData, ListAllUsersData, CreateRoadmapData, UpdateRoadmapData, UpdateRoadmapVariables, DeleteRoadmapData, DeleteRoadmapVariables, GetRoadmapData, GetRoadmapVariables, ListRoadmapsData, CreateMilestoneData, CreateMilestoneVariables, UpdateMilestoneData, UpdateMilestoneVariables, DeleteMilestoneData, DeleteMilestoneVariables, GetMilestoneData, GetMilestoneVariables, ListMilestonesData, ListMilestonesVariables, CreateTaskData, CreateTaskVariables, UpdateTaskData, UpdateTaskVariables, DeleteTaskData, DeleteTaskVariables, GetTaskData, GetTaskVariables, ListTasksData, ListTasksVariables, CreateProjectData, CreateProjectVariables, UpdateProjectData, UpdateProjectVariables, DeleteProjectData, DeleteProjectVariables, GetProjectData, GetProjectVariables, ListProjectsData, CreateProgressLogData, CreateProgressLogVariables, UpdateProgressLogData, UpdateProgressLogVariables, DeleteProgressLogData, DeleteProgressLogVariables, GetProgressLogData, GetProgressLogVariables, ListMyProgressLogsData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateUser(options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;
export function useCreateUser(dc: DataConnect, options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;

export function useUpdateCurrentUser(options?: useDataConnectMutationOptions<UpdateCurrentUserData, FirebaseError, void>): UseDataConnectMutationResult<UpdateCurrentUserData, undefined>;
export function useUpdateCurrentUser(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateCurrentUserData, FirebaseError, void>): UseDataConnectMutationResult<UpdateCurrentUserData, undefined>;

export function useDeleteCurrentUser(options?: useDataConnectMutationOptions<DeleteCurrentUserData, FirebaseError, void>): UseDataConnectMutationResult<DeleteCurrentUserData, undefined>;
export function useDeleteCurrentUser(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteCurrentUserData, FirebaseError, void>): UseDataConnectMutationResult<DeleteCurrentUserData, undefined>;

export function useGetCurrentUser(options?: useDataConnectQueryOptions<GetCurrentUserData>): UseDataConnectQueryResult<GetCurrentUserData, undefined>;
export function useGetCurrentUser(dc: DataConnect, options?: useDataConnectQueryOptions<GetCurrentUserData>): UseDataConnectQueryResult<GetCurrentUserData, undefined>;

export function useListAllUsers(options?: useDataConnectQueryOptions<ListAllUsersData>): UseDataConnectQueryResult<ListAllUsersData, undefined>;
export function useListAllUsers(dc: DataConnect, options?: useDataConnectQueryOptions<ListAllUsersData>): UseDataConnectQueryResult<ListAllUsersData, undefined>;

export function useCreateRoadmap(options?: useDataConnectMutationOptions<CreateRoadmapData, FirebaseError, void>): UseDataConnectMutationResult<CreateRoadmapData, undefined>;
export function useCreateRoadmap(dc: DataConnect, options?: useDataConnectMutationOptions<CreateRoadmapData, FirebaseError, void>): UseDataConnectMutationResult<CreateRoadmapData, undefined>;

export function useUpdateRoadmap(options?: useDataConnectMutationOptions<UpdateRoadmapData, FirebaseError, UpdateRoadmapVariables>): UseDataConnectMutationResult<UpdateRoadmapData, UpdateRoadmapVariables>;
export function useUpdateRoadmap(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateRoadmapData, FirebaseError, UpdateRoadmapVariables>): UseDataConnectMutationResult<UpdateRoadmapData, UpdateRoadmapVariables>;

export function useDeleteRoadmap(options?: useDataConnectMutationOptions<DeleteRoadmapData, FirebaseError, DeleteRoadmapVariables>): UseDataConnectMutationResult<DeleteRoadmapData, DeleteRoadmapVariables>;
export function useDeleteRoadmap(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteRoadmapData, FirebaseError, DeleteRoadmapVariables>): UseDataConnectMutationResult<DeleteRoadmapData, DeleteRoadmapVariables>;

export function useGetRoadmap(vars: GetRoadmapVariables, options?: useDataConnectQueryOptions<GetRoadmapData>): UseDataConnectQueryResult<GetRoadmapData, GetRoadmapVariables>;
export function useGetRoadmap(dc: DataConnect, vars: GetRoadmapVariables, options?: useDataConnectQueryOptions<GetRoadmapData>): UseDataConnectQueryResult<GetRoadmapData, GetRoadmapVariables>;

export function useListRoadmaps(options?: useDataConnectQueryOptions<ListRoadmapsData>): UseDataConnectQueryResult<ListRoadmapsData, undefined>;
export function useListRoadmaps(dc: DataConnect, options?: useDataConnectQueryOptions<ListRoadmapsData>): UseDataConnectQueryResult<ListRoadmapsData, undefined>;

export function useCreateMilestone(options?: useDataConnectMutationOptions<CreateMilestoneData, FirebaseError, CreateMilestoneVariables>): UseDataConnectMutationResult<CreateMilestoneData, CreateMilestoneVariables>;
export function useCreateMilestone(dc: DataConnect, options?: useDataConnectMutationOptions<CreateMilestoneData, FirebaseError, CreateMilestoneVariables>): UseDataConnectMutationResult<CreateMilestoneData, CreateMilestoneVariables>;

export function useUpdateMilestone(options?: useDataConnectMutationOptions<UpdateMilestoneData, FirebaseError, UpdateMilestoneVariables>): UseDataConnectMutationResult<UpdateMilestoneData, UpdateMilestoneVariables>;
export function useUpdateMilestone(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateMilestoneData, FirebaseError, UpdateMilestoneVariables>): UseDataConnectMutationResult<UpdateMilestoneData, UpdateMilestoneVariables>;

export function useDeleteMilestone(options?: useDataConnectMutationOptions<DeleteMilestoneData, FirebaseError, DeleteMilestoneVariables>): UseDataConnectMutationResult<DeleteMilestoneData, DeleteMilestoneVariables>;
export function useDeleteMilestone(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteMilestoneData, FirebaseError, DeleteMilestoneVariables>): UseDataConnectMutationResult<DeleteMilestoneData, DeleteMilestoneVariables>;

export function useGetMilestone(vars: GetMilestoneVariables, options?: useDataConnectQueryOptions<GetMilestoneData>): UseDataConnectQueryResult<GetMilestoneData, GetMilestoneVariables>;
export function useGetMilestone(dc: DataConnect, vars: GetMilestoneVariables, options?: useDataConnectQueryOptions<GetMilestoneData>): UseDataConnectQueryResult<GetMilestoneData, GetMilestoneVariables>;

export function useListMilestones(vars: ListMilestonesVariables, options?: useDataConnectQueryOptions<ListMilestonesData>): UseDataConnectQueryResult<ListMilestonesData, ListMilestonesVariables>;
export function useListMilestones(dc: DataConnect, vars: ListMilestonesVariables, options?: useDataConnectQueryOptions<ListMilestonesData>): UseDataConnectQueryResult<ListMilestonesData, ListMilestonesVariables>;

export function useCreateTask(options?: useDataConnectMutationOptions<CreateTaskData, FirebaseError, CreateTaskVariables>): UseDataConnectMutationResult<CreateTaskData, CreateTaskVariables>;
export function useCreateTask(dc: DataConnect, options?: useDataConnectMutationOptions<CreateTaskData, FirebaseError, CreateTaskVariables>): UseDataConnectMutationResult<CreateTaskData, CreateTaskVariables>;

export function useUpdateTask(options?: useDataConnectMutationOptions<UpdateTaskData, FirebaseError, UpdateTaskVariables>): UseDataConnectMutationResult<UpdateTaskData, UpdateTaskVariables>;
export function useUpdateTask(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateTaskData, FirebaseError, UpdateTaskVariables>): UseDataConnectMutationResult<UpdateTaskData, UpdateTaskVariables>;

export function useDeleteTask(options?: useDataConnectMutationOptions<DeleteTaskData, FirebaseError, DeleteTaskVariables>): UseDataConnectMutationResult<DeleteTaskData, DeleteTaskVariables>;
export function useDeleteTask(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteTaskData, FirebaseError, DeleteTaskVariables>): UseDataConnectMutationResult<DeleteTaskData, DeleteTaskVariables>;

export function useGetTask(vars: GetTaskVariables, options?: useDataConnectQueryOptions<GetTaskData>): UseDataConnectQueryResult<GetTaskData, GetTaskVariables>;
export function useGetTask(dc: DataConnect, vars: GetTaskVariables, options?: useDataConnectQueryOptions<GetTaskData>): UseDataConnectQueryResult<GetTaskData, GetTaskVariables>;

export function useListTasks(vars: ListTasksVariables, options?: useDataConnectQueryOptions<ListTasksData>): UseDataConnectQueryResult<ListTasksData, ListTasksVariables>;
export function useListTasks(dc: DataConnect, vars: ListTasksVariables, options?: useDataConnectQueryOptions<ListTasksData>): UseDataConnectQueryResult<ListTasksData, ListTasksVariables>;

export function useCreateProject(options?: useDataConnectMutationOptions<CreateProjectData, FirebaseError, CreateProjectVariables>): UseDataConnectMutationResult<CreateProjectData, CreateProjectVariables>;
export function useCreateProject(dc: DataConnect, options?: useDataConnectMutationOptions<CreateProjectData, FirebaseError, CreateProjectVariables>): UseDataConnectMutationResult<CreateProjectData, CreateProjectVariables>;

export function useUpdateProject(options?: useDataConnectMutationOptions<UpdateProjectData, FirebaseError, UpdateProjectVariables>): UseDataConnectMutationResult<UpdateProjectData, UpdateProjectVariables>;
export function useUpdateProject(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateProjectData, FirebaseError, UpdateProjectVariables>): UseDataConnectMutationResult<UpdateProjectData, UpdateProjectVariables>;

export function useDeleteProject(options?: useDataConnectMutationOptions<DeleteProjectData, FirebaseError, DeleteProjectVariables>): UseDataConnectMutationResult<DeleteProjectData, DeleteProjectVariables>;
export function useDeleteProject(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteProjectData, FirebaseError, DeleteProjectVariables>): UseDataConnectMutationResult<DeleteProjectData, DeleteProjectVariables>;

export function useGetProject(vars: GetProjectVariables, options?: useDataConnectQueryOptions<GetProjectData>): UseDataConnectQueryResult<GetProjectData, GetProjectVariables>;
export function useGetProject(dc: DataConnect, vars: GetProjectVariables, options?: useDataConnectQueryOptions<GetProjectData>): UseDataConnectQueryResult<GetProjectData, GetProjectVariables>;

export function useListProjects(options?: useDataConnectQueryOptions<ListProjectsData>): UseDataConnectQueryResult<ListProjectsData, undefined>;
export function useListProjects(dc: DataConnect, options?: useDataConnectQueryOptions<ListProjectsData>): UseDataConnectQueryResult<ListProjectsData, undefined>;

export function useCreateProgressLog(options?: useDataConnectMutationOptions<CreateProgressLogData, FirebaseError, CreateProgressLogVariables>): UseDataConnectMutationResult<CreateProgressLogData, CreateProgressLogVariables>;
export function useCreateProgressLog(dc: DataConnect, options?: useDataConnectMutationOptions<CreateProgressLogData, FirebaseError, CreateProgressLogVariables>): UseDataConnectMutationResult<CreateProgressLogData, CreateProgressLogVariables>;

export function useUpdateProgressLog(options?: useDataConnectMutationOptions<UpdateProgressLogData, FirebaseError, UpdateProgressLogVariables>): UseDataConnectMutationResult<UpdateProgressLogData, UpdateProgressLogVariables>;
export function useUpdateProgressLog(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateProgressLogData, FirebaseError, UpdateProgressLogVariables>): UseDataConnectMutationResult<UpdateProgressLogData, UpdateProgressLogVariables>;

export function useDeleteProgressLog(options?: useDataConnectMutationOptions<DeleteProgressLogData, FirebaseError, DeleteProgressLogVariables>): UseDataConnectMutationResult<DeleteProgressLogData, DeleteProgressLogVariables>;
export function useDeleteProgressLog(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteProgressLogData, FirebaseError, DeleteProgressLogVariables>): UseDataConnectMutationResult<DeleteProgressLogData, DeleteProgressLogVariables>;

export function useGetProgressLog(vars: GetProgressLogVariables, options?: useDataConnectQueryOptions<GetProgressLogData>): UseDataConnectQueryResult<GetProgressLogData, GetProgressLogVariables>;
export function useGetProgressLog(dc: DataConnect, vars: GetProgressLogVariables, options?: useDataConnectQueryOptions<GetProgressLogData>): UseDataConnectQueryResult<GetProgressLogData, GetProgressLogVariables>;

export function useListMyProgressLogs(options?: useDataConnectQueryOptions<ListMyProgressLogsData>): UseDataConnectQueryResult<ListMyProgressLogsData, undefined>;
export function useListMyProgressLogs(dc: DataConnect, options?: useDataConnectQueryOptions<ListMyProgressLogsData>): UseDataConnectQueryResult<ListMyProgressLogsData, undefined>;
