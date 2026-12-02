/**
 * Orbit tools the gateway exposes; every other upstream tool is hidden and cannot be called. Names must match Orbit
 * exactly. Startup logs a warning when Orbit no longer offers one. A gateway tool in `CompositeTools` with the same
 * name replaces the forwarded tool.
 */
export const EXPOSED_TOOLS: ReadonlyArray<string> = [
  // Timesheet and time entries
  'GetTimesheetWeek',
  'GetTimesheetStatus',
  'ListTimeEntries',
  'GetTimeEntry',
  'CreateTimeEntry',
  'UpdateTimeEntry',
  'MoveTimeEntry',
  'SplitTimeEntry',
  'DeleteTimeEntry',
  'ConfirmPlannedEntry',
  'SubmitTimesheet',
  'GetRunningTimer',
  'StartTimer',
  'StopTimer',

  // Tasks and projects to book on
  'ListMyTasks',
  'SearchProjectItems',
  'ListPlannableTasks',
  'ListProjects',
  'GetProject',
  'GetProjectOpenItems',
  'ListRates',
  'AddProjectTask',
  'CloseProjectTask',
  'UpdateProject',
  'UpdateProjectTask',

  // Planning (read-only)
  'ListPlannedEntries',
  'GetPlannedEntry',
  'GetPlannerBoard',
  'ListAbsences',
  'ListReservations',
  'FindFreeCapacity',

  // Tickets
  'ListTickets',
  'GetTicket',
  'GetTicketDetail',
  'ListTicketComments',
  'AddInternalComment',
  'ReplyToTicket',
  'CloseTicket',
  'CloseTicketSilently',
  'SetTicketOwner',
  'LinkTicketToProject',

  // Boards and todos
  'ListBoards',
  'ListBoardLists',
  'ListTodos',
  'GetTodo',
  'GetTodoDetail',
  'CreateTodo',
  'UpdateTodo',
  'MoveTodo',
  'LinkTodo',
  'ListMessages',
  'AddMessage',

  // Lookups
  'ListUsers',
  'SearchCrm',
];
