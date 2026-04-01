// 状态标签中文映射

export const ISSUE_STATUS_LABELS: Record<string, string> = {
  backlog: "待办",
  todo: "待办",
  in_progress: "进行中",
  in_review: "审核中",
  done: "已完成",
  blocked: "已阻塞",
  cancelled: "已取消",
};

export const AGENT_STATUS_LABELS: Record<string, string> = {
  active: "活跃",
  paused: "已暂停",
  idle: "空闲",
  running: "运行中",
  error: "错误",
  pending_approval: "待审批",
  terminated: "已终止",
};

export const ISSUE_PRIORITY_LABELS: Record<string, string> = {
  critical: "紧急",
  high: "高",
  medium: "中",
  low: "低",
};

export const GOAL_STATUS_LABELS: Record<string, string> = {
  planned: "计划中",
  active: "进行中",
  achieved: "已达成",
  cancelled: "已取消",
};

export const PROJECT_STATUS_LABELS: Record<string, string> = {
  backlog: "待办",
  planned: "计划中",
  in_progress: "进行中",
  completed: "已完成",
  cancelled: "已取消",
};

export const APPROVAL_STATUS_LABELS: Record<string, string> = {
  pending: "待处理",
  revision_requested: "需修改",
  approved: "已批准",
  rejected: "已拒绝",
  cancelled: "已取消",
};

export const COMPANY_STATUS_LABELS: Record<string, string> = {
  active: "活跃",
  paused: "已暂停",
  archived: "已归档",
};

export function getIssueStatusLabel(status: string): string {
  return ISSUE_STATUS_LABELS[status] ?? status.replace(/_/g, " ");
}

export function getAgentStatusLabel(status: string): string {
  return AGENT_STATUS_LABELS[status] ?? status.replace(/_/g, " ");
}

export function getPriorityLabel(priority: string): string {
  return ISSUE_PRIORITY_LABELS[priority] ?? priority;
}

export function getGoalStatusLabel(status: string): string {
  return GOAL_STATUS_LABELS[status] ?? status.replace(/_/g, " ");
}

export function getProjectStatusLabel(status: string): string {
  return PROJECT_STATUS_LABELS[status] ?? status.replace(/_/g, " ");
}

export function getApprovalStatusLabel(status: string): string {
  return APPROVAL_STATUS_LABELS[status] ?? status.replace(/_/g, " ");
}