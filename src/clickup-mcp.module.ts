import { Module } from '@nestjs/common';
import { CommentsResolver } from './resolvers/comments.resolver';
import { CustomTaskTypesResolver } from './resolvers/custom-task-types.resolver';
import { CustomFieldsResolver } from './resolvers/custom-fields.resolver';
import { FoldersResolver } from './resolvers/folders.resolver';
import { GoalsResolver } from './resolvers/goals.resolver';
import { ListsResolver } from './resolvers/lists.resolver';
import { SharedHierarchyResolver } from './resolvers/shared-hierarchy.resolver';
import { SpacesResolver } from './resolvers/spaces.resolver';
import { TagsResolver } from './resolvers/tags.resolver';
import { TasksResolver } from './resolvers/tasks.resolver';
import { TaskChecklistsResolver } from './resolvers/task-checklists.resolver';
import { TimeTrackingResolver } from './resolvers/time-tracking.resolver';
import { TaskRelationshipsResolver } from './resolvers/task-relationships.resolver';
import { ViewsResolver } from './resolvers/views.resolver';
import { TeamsResolver } from './resolvers/teams.resolver';

@Module({
  imports: [],
  providers: [
    CommentsResolver,
    CustomTaskTypesResolver,
    CustomFieldsResolver,
    FoldersResolver,
    GoalsResolver,
    ListsResolver,
    SharedHierarchyResolver,
    SpacesResolver,
    TagsResolver,
    TasksResolver,
    TaskChecklistsResolver,
    TimeTrackingResolver,
    TaskRelationshipsResolver,
    ViewsResolver,
    TeamsResolver,
  ],
})
export class ClickupMcpModule {}
