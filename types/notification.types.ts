/** One notification as GET /notifications returns it. */
export interface NotificationItem {
  id: string;
  type: string;
  title: string;
  message?: string | null;
  isRead: boolean;
  createdAt: string;
  sender?: {
    firstName?: string | null;
    lastName?: string | null;
    username: string;
    avatar?: string | { url: string } | null;
  } | null;
}
