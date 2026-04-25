export const mockUser = {
  id: "user-1",
  name: "Alex Johnson",
  role: "Lead Coordinator",
  email: "alex.j@rescuecore.org",
  skills: ["Logistics", "First Aid", "Communication"],
  isAvailable: true,
  isAdmin: false
};

export const mockVolunteers = [
  { id: 1, lat: 40.7128, lng: -74.0060, name: "Sarah Chen", skill: "Medical" },
  { id: 2, lat: 40.7150, lng: -74.0100, name: "Mike Ross", skill: "First Aid" },
  { id: 3, lat: 40.7180, lng: -74.0080, name: "Emma Watson", skill: "Logistics" }
];

export const mockTasks = [
  { id: 1, lat: 40.7200, lng: -74.0120, title: "Medical Supplies", description: "Deliver urgent medical supplies to the downtown triage center.", urgency: "critical", status: "open", skill: "Medical", distance: "1.2 km", createdBy: "user-1", progress: 0 },
  { id: 2, lat: 40.7080, lng: -74.0040, title: "Food Distribution", description: "Help distribute MREs and water to displaced residents at the community shelter.", urgency: "high", status: "open", skill: "Logistics", distance: "3.5 km", progress: 0 },
  { id: 3, lat: 40.7300, lng: -74.0200, title: "Search & Rescue Area 4", description: "Join the search party sweeping the collapsed structures in sector 4.", urgency: "critical", status: "open", skill: "Rescue", distance: "0.8 km", progress: 0 },
  { id: 4, lat: 40.7150, lng: -73.9900, title: "Traffic Coordination", description: "Direct emergency vehicles through the blocked intersections on 5th Ave.", urgency: "medium", status: "assigned", skill: "Coordination", distance: "2.1 km", assignedTo: "user-1", progress: 25, timeline: [{ status: "assigned", time: "10m ago" }] },
  { id: 5, lat: 40.7400, lng: -73.9800, title: "First Aid Station Setup", description: "Assist in setting up tents and cots for the temporary first aid station.", urgency: "high", status: "assigned", skill: "First Aid", distance: "4.0 km", assignedTo: "other-user", progress: 20 },
  { id: 6, lat: 40.7500, lng: -74.0000, title: "Debris Clearing", description: "Clear fallen trees and debris from main access roads.", urgency: "medium", status: "assigned", skill: "Physical", distance: "5.5 km", assignedTo: "other-user", progress: 40 },
  { id: 7, lat: 40.7000, lng: -74.0200, title: "Communications Relay", description: "Set up ham radio relay point to establish comms with neighboring districts.", urgency: "critical", status: "in_progress", skill: "Communications", distance: "2.8 km", assignedTo: "user-1", progress: 75, timeline: [{ status: "assigned", time: "5h ago" }, { status: "in_progress", time: "4h ago" }] },
  { id: 8, lat: 40.7600, lng: -73.9700, title: "Elderly Evacuation", description: "Assist in evacuating residents from the Sunrise Assisted Living facility.", urgency: "high", status: "open", skill: "Rescue", distance: "6.1 km", createdBy: "user-1", progress: 0 },
  { id: 9, lat: 40.6900, lng: -74.0300, title: "Water Purification", description: "Operate the mobile water purification unit at the riverfront.", urgency: "medium", status: "assigned", skill: "Logistics", distance: "4.5 km", assignedTo: "other-user", progress: 30 },
  { id: 10, lat: 40.7800, lng: -73.9600, title: "Power Generator Setup", description: "Install emergency backup generators at the local hospital.", urgency: "critical", status: "completed", skill: "Engineering", distance: "8.2 km", assignedTo: "other-user", progress: 100 },
  { id: 11, lat: 40.6800, lng: -73.9500, title: "Animal Rescue", description: "Capture and transport stray and abandoned pets to the temporary shelter.", urgency: "low", status: "open", skill: "Rescue", distance: "7.0 km", progress: 0 },
  { id: 12, lat: 40.7700, lng: -73.9900, title: "Damage Assessment", description: "Survey and document structural damage using drone equipment.", urgency: "low", status: "completed", skill: "Logistics", distance: "6.5 km", assignedTo: "user-1", progress: 100, timeline: [{ status: "assigned", time: "1d ago" }, { status: "completed", time: "2h ago" }] }
];

export const mockActivities = [
  { id: 1, user: "John", action: "started task Medical Supply", time: "2 min ago", avatar: "J" },
  { id: 2, user: "System", action: "New task created: Food Distribution", time: "15 min ago", avatar: "S" },
  { id: 3, user: "Sarah", action: "joined as volunteer", time: "1 hour ago", avatar: "S" },
  { id: 4, user: "Mike", action: "completed task Supply Drop", time: "2 hours ago", avatar: "M" },
  { id: 5, user: "Emma", action: "updated location status", time: "3 hours ago", avatar: "E" }
];

export const mockRecommendations = [
  { id: 1, title: "Medical Support Needed", match: 92, distance: "1.2 km", urgency: "critical" },
  { id: 2, title: "Supply Transport", match: 88, distance: "3.5 km", urgency: "high" },
  { id: 3, title: "Traffic Coordination", match: 85, distance: "5.0 km", urgency: "medium" },
  { id: 4, title: "First Aid Station", match: 80, distance: "6.2 km", urgency: "medium" }
];

export const mockNotifications = [
  {
    id: 1,
    type: "assignment",
    title: "Task Assigned",
    message: "Medical Supplies task has been assigned to you",
    timestamp: "2 minutes ago",
    read: false,
    taskId: "task-1",
    actionUrl: "/tasks/task-1"
  },
  {
    id: 2,
    type: "urgent",
    title: "Urgent: Critical Task",
    message: "New critical task 'Search & Rescue' needs immediate attention",
    timestamp: "15 minutes ago",
    read: false,
    taskId: "task-2",
    actionUrl: "/tasks/task-2"
  },
  {
    id: 3,
    type: "update",
    title: "Task Progress",
    message: "John completed 'Food Distribution' task",
    timestamp: "1 hour ago",
    read: true,
    taskId: "task-3"
  },
  {
    id: 4,
    type: "new_task",
    title: "New Task Available",
    message: "First Aid Station Setup needs volunteers",
    timestamp: "2 hours ago",
    read: false,
    taskId: "task-4"
  },
  {
    id: 5,
    type: "volunteer",
    title: "New Volunteer",
    message: "Sarah Chen joined as Medical responder",
    timestamp: "3 hours ago",
    read: true
  },
  {
    id: 6,
    type: "assignment",
    title: "Task Reassigned",
    message: "Traffic Coordination was reassigned to your team",
    timestamp: "5 hours ago",
    read: false,
    taskId: "task-5"
  },
  {
    id: 7,
    type: "update",
    title: "Task Completed",
    message: "Debris Clearing task marked as completed",
    timestamp: "Yesterday",
    read: true,
    taskId: "task-6"
  },
  {
    id: 8,
    type: "urgent",
    title: "Emergency Alert",
    message: "Weather warning issued in Zone A",
    timestamp: "Yesterday",
    read: false
  }
];
