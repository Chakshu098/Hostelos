import React, { createContext, useState, useContext, useEffect } from 'react';


export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  department: string;
  year: number;
  email: string;
  parentName: string;
  parentEmail: string;
  block: string;
  roomNumber: string;
  bedDesignation: string;
  status: 'In Hostel' | 'Out on Leave' | 'Checked Out';
  lifestylePrefs: {
    sleep: string;
    study: string;
    social: string;
    diet: string;
  };
}

export interface Room {
  id: string;
  blockName: string;
  floor: number;
  roomNumber: string;
  type: 'Single' | 'Double' | 'Triple';
  capacity: number;
  occupantIds: string[];
  maintenanceStatus: 'Clean' | 'Pending Clean' | 'Repairing' | 'Critical Issue';
  powerConsumption: number; 
}

export interface LeaveRequest {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  roomNumber: string;
  destination: string;
  purpose: string;
  departureDate: string;
  returnDate: string;
  parentApproval: 'Pending' | 'Approved' | 'Denied';
  wardenApproval: 'Pending' | 'Approved' | 'Denied';
  status: 'Pending Parent' | 'Pending Warden' | 'Approved' | 'Rejected' | 'Active' | 'Returned';
}

export interface VisitorRecord {
  id: string;
  visitorName: string;
  relationship: string;
  idNumber: string;
  hostName: string;
  hostRoll: string;
  hostRoom: string;
  purpose: string;
  checkInTime: string;
  checkOutTime: string | null;
  status: 'Pre-Registered' | 'Checked-In' | 'Overdue' | 'Checked-Out';
}

export interface ComplaintTicket {
  id: string;
  studentName: string;
  rollNumber: string;
  roomNumber: string;
  blockName: string;
  title: string;
  category: 'Plumbing' | 'Electrical' | 'Facilities' | 'IT Network' | 'Pest Control';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  aiConfidence: number; 
  aiReasoning: string;
  status: 'Open' | 'Assigned' | 'In Progress' | 'Escalated' | 'Resolved' | 'Closed';
  createdDate: string;
  description: string;
  comments: { sender: string; text: string; time: string }[];
}

export interface BillingInvoice {
  id: string;
  studentName: string;
  rollNumber: string;
  description: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Unpaid' | 'Overdue';
  category: 'Hostel Fee' | 'Mess Fee' | 'Electricity' | 'Late Curfew Fine';
}

export interface MessMenu {
  day: string;
  breakfast: string;
  lunch: string;
  snacks: string;
  dinner: string;
  attendance: { breakfast: number; lunch: number; snacks: number; dinner: number };
  wasteKg: number;
  sentimentScore: number; 
}

export interface SOSAlert {
  id: string;
  studentName: string;
  rollNumber: string;
  blockName: string;
  roomNumber: string;
  alertType: 'Medical Emergency' | 'Fire Outbreak' | 'Intruder Alert' | 'Other';
  timestamp: string;
  status: 'Active' | 'Responders Dispatched' | 'Resolved';
  responderName?: string;
  timeline: { title: string; time: string }[];
}


interface AppContextType {
  role: 'Student' | 'Parent' | 'Warden' | 'Admin' | 'Security' | 'Maintenance';
  changeRole: (newRole: 'Student' | 'Parent' | 'Warden' | 'Admin' | 'Security' | 'Maintenance') => void;
  students: Student[];
  rooms: Room[];
  leaves: LeaveRequest[];
  visitors: VisitorRecord[];
  complaints: ComplaintTicket[];
  billing: BillingInvoice[];
  messMenus: MessMenu[];
  sosAlerts: SOSAlert[];
  
  
  submitComplaint: (title: string, category: ComplaintTicket['category'], priority: ComplaintTicket['priority'], description: string, studentId: string) => void;
  addCommentToComplaint: (id: string, text: string, sender: string) => void;
  updateComplaintStatus: (id: string, status: ComplaintTicket['status']) => void;
  
  submitLeaveRequest: (studentId: string, destination: string, purpose: string, departure: string, returnDate: string) => void;
  updateParentApproval: (leaveId: string, status: 'Approved' | 'Denied') => void;
  updateWardenApproval: (leaveId: string, status: 'Approved' | 'Denied') => void;
  
  preRegisterVisitor: (name: string, relation: string, idNumber: string, hostId: string, purpose: string) => void;
  checkInVisitor: (id: string) => void;
  checkOutVisitor: (id: string) => void;
  
  payInvoice: (invoiceId: string) => void;
  triggerSOS: (studentId: string, type: SOSAlert['alertType']) => void;
  updateSOSStatus: (id: string, status: SOSAlert['status'], responder?: string) => void;
  allocateRoom: (roomId: string, studentId: string, bedDesignation: string) => void;
  deallocateRoom: (studentId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);


const initialStudents: Student[] = [
  {
    id: 's1',
    name: 'Ananya Mehta',
    rollNumber: '2024CS102',
    department: 'Computer Science',
    year: 2,
    email: 'ananya.mehta@iitd.ac.in',
    parentName: 'Rekha Mehta',
    parentEmail: 'rekha.mehta@gmail.com',
    block: 'Block C (Women)',
    roomNumber: '202',
    bedDesignation: 'A',
    status: 'In Hostel',
    lifestylePrefs: { sleep: 'Night Owl (2 AM - 9 AM)', study: 'Library & Room Mix', social: 'Friendly & Quiet', diet: 'Vegetarian' }
  },
  {
    id: 's2',
    name: 'Tanya Sen',
    rollNumber: '2024EE180',
    department: 'Electrical Engineering',
    year: 2,
    email: 'tanya.sen@iitd.ac.in',
    parentName: 'Arun Sen',
    parentEmail: 'arun.sen@gmail.com',
    block: 'Block C (Women)',
    roomNumber: '202',
    bedDesignation: 'B',
    status: 'In Hostel',
    lifestylePrefs: { sleep: 'Night Owl (1:30 AM - 8:30 AM)', study: 'Room Study mostly', social: 'Introverted', diet: 'Vegetarian' }
  },
  {
    id: 's3',
    name: 'Aarav Sharma',
    rollNumber: '2023CS201',
    department: 'Computer Science',
    year: 3,
    email: 'aarav.sharma@iitd.ac.in',
    parentName: 'Suresh Sharma',
    parentEmail: 'suresh.sharma@gmail.com',
    block: 'Block A (Men)',
    roomNumber: '304',
    bedDesignation: 'A',
    status: 'In Hostel',
    lifestylePrefs: { sleep: 'Early Bird (11 PM - 6 AM)', study: 'Group Study Labs', social: 'Extroverted', diet: 'Non-Vegetarian' }
  },
  {
    id: 's4',
    name: 'Rohan Verma',
    rollNumber: '2023EE104',
    department: 'Electrical Engineering',
    year: 3,
    email: 'rohan.verma@iitd.ac.in',
    parentName: 'Vijay Verma',
    parentEmail: 'vijay.verma@gmail.com',
    block: 'Block A (Men)',
    roomNumber: '304',
    bedDesignation: 'B',
    status: 'In Hostel',
    lifestylePrefs: { sleep: 'Early Bird (10:30 PM - 5:30 AM)', study: 'Quiet Spaces', social: 'Friendly & Quiet', diet: 'Non-Vegetarian' }
  },
  {
    id: 's5',
    name: 'Kabir Das',
    rollNumber: '2022ME155',
    department: 'Mechanical Engineering',
    year: 4,
    email: 'kabir.das@iitd.ac.in',
    parentName: 'Mohit Das',
    parentEmail: 'mohit.das@gmail.com',
    block: 'Block A (Men)',
    roomNumber: '108',
    bedDesignation: 'A',
    status: 'Out on Leave',
    lifestylePrefs: { sleep: 'Irregular Schedule', study: 'Library only', social: 'Extroverted', diet: 'Non-Vegetarian' }
  }
];

const initialRooms: Room[] = [
  { id: 'r1', blockName: 'Block C (Women)', floor: 2, roomNumber: '201', type: 'Double', capacity: 2, occupantIds: [], maintenanceStatus: 'Clean', powerConsumption: 145 },
  { id: 'r2', blockName: 'Block C (Women)', floor: 2, roomNumber: '202', type: 'Double', capacity: 2, occupantIds: ['s1', 's2'], maintenanceStatus: 'Pending Clean', powerConsumption: 210 },
  { id: 'r3', blockName: 'Block C (Women)', floor: 2, roomNumber: '203', type: 'Double', capacity: 2, occupantIds: [], maintenanceStatus: 'Repairing', powerConsumption: 12 },
  { id: 'r4', blockName: 'Block A (Men)', floor: 3, roomNumber: '304', type: 'Double', capacity: 2, occupantIds: ['s3', 's4'], maintenanceStatus: 'Clean', powerConsumption: 340 },
  { id: 'r5', blockName: 'Block A (Men)', floor: 1, roomNumber: '108', type: 'Single', capacity: 1, occupantIds: ['s5'], maintenanceStatus: 'Clean', powerConsumption: 180 },
  { id: 'r6', blockName: 'Block A (Men)', floor: 1, roomNumber: '109', type: 'Double', capacity: 2, occupantIds: [], maintenanceStatus: 'Critical Issue', powerConsumption: 0 }
];

const initialLeaves: LeaveRequest[] = [
  {
    id: 'l1',
    studentId: 's1',
    studentName: 'Ananya Mehta',
    rollNumber: '2024CS102',
    roomNumber: '202',
    destination: 'Vasant Kunj, New Delhi (Home)',
    purpose: 'Weekend visit to family on mother\'s birthday.',
    departureDate: '2026-06-13T17:00:00',
    returnDate: '2026-06-14T21:00:00',
    parentApproval: 'Approved',
    wardenApproval: 'Pending',
    status: 'Pending Warden'
  },
  {
    id: 'l2',
    studentId: 's5',
    studentName: 'Kabir Das',
    rollNumber: '2022ME155',
    roomNumber: '108',
    destination: 'Noida Sect. 62 (Uncle\'s Residence)',
    purpose: 'Sickness recovery, going to family doctor.',
    departureDate: '2026-06-11T10:00:00',
    returnDate: '2026-06-15T18:00:00',
    parentApproval: 'Approved',
    wardenApproval: 'Approved',
    status: 'Active'
  }
];

const initialVisitors: VisitorRecord[] = [
  {
    id: 'v1',
    visitorName: 'Ramesh Kumar',
    relationship: 'Father',
    idNumber: 'AADH-8920-1049',
    hostName: 'Aarav Sharma',
    hostRoll: '2023CS201',
    hostRoom: '304',
    purpose: 'Dropping off luggage and home cooked meals.',
    checkInTime: '2026-06-13T14:02:00',
    checkOutTime: null,
    status: 'Checked-In'
  },
  {
    id: 'v2',
    visitorName: 'Sunita Verma',
    relationship: 'Mother',
    idNumber: 'DL-9082-10829',
    hostName: 'Rohan Verma',
    hostRoll: '2023EE104',
    hostRoom: '304',
    purpose: 'Checking hostel room conditions.',
    checkInTime: '2026-06-13T11:00:00',
    checkOutTime: '2026-06-13T12:30:00',
    status: 'Checked-Out'
  }
];

const initialComplaints: ComplaintTicket[] = [
  {
    id: 'c1',
    studentName: 'Ananya Mehta',
    rollNumber: '2024CS102',
    roomNumber: '202',
    blockName: 'Block C (Women)',
    title: 'Bathroom water heater plumbing leak',
    category: 'Plumbing',
    priority: 'High',
    aiConfidence: 94,
    aiReasoning: 'Plumbing leaks in double room bathroom clusters present a critical risk of lower-floor ceiling mold and structural damage. Suggested SLA resolution window set to: 2 hours.',
    status: 'In Progress',
    createdDate: '2026-06-13T10:15:00',
    description: 'Hot water valve is dripping continuously. It has flooded the floor tile corners.',
    comments: [
      { sender: 'AI Classifier', text: 'Auto-routed to plumbing queue. Priority elevated to High due to structural safety parameters.', time: '10:15' },
      { sender: 'Warden Staff', text: 'Technician Mr. Rajesh allocated to inspect.', time: '10:30' }
    ]
  },
  {
    id: 'c2',
    studentName: 'Rohan Verma',
    rollNumber: '2023EE104',
    roomNumber: '304',
    blockName: 'Block A (Men)',
    title: 'WiFi connection repeatedly drops packets',
    category: 'IT Network',
    priority: 'Medium',
    aiConfidence: 82,
    aiReasoning: 'Internet outages affect study workflows. Ranked medium priority based on historical student feedback networks.',
    status: 'Open',
    createdDate: '2026-06-13T13:45:00',
    description: 'Ping latency spikes to 2000ms every minute. Restricting laboratory connection usage.',
    comments: []
  }
];

const initialBilling: BillingInvoice[] = [
  { id: 'b1', studentName: 'Ananya Mehta', rollNumber: '2024CS102', description: 'Monthly Mess Food Charge (June)', amount: 120.00, dueDate: '2026-06-20', status: 'Unpaid', category: 'Mess Fee' },
  { id: 'b1_util', studentName: 'Ananya Mehta', rollNumber: '2024CS102', description: 'AC Electricity Utility Block C Room 202', amount: 24.00, dueDate: '2026-06-25', status: 'Unpaid', category: 'Electricity' },
  { id: 'b2', studentName: 'Aarav Sharma', rollNumber: '2023CS201', description: 'Annual Room Occupancy Fee', amount: 800.00, dueDate: '2026-06-10', status: 'Paid', category: 'Hostel Fee' }
];

const initialMessMenus: MessMenu[] = [
  { day: 'Monday', breakfast: 'Idli, Vada, Chutney, Tea', lunch: 'Roti, Dal Tadka, Seasonal Mix Veg, Rice', snacks: 'Samosa, Mint Chutney, Coffee', dinner: 'Puri, Aloo Dum, Kheer, Rice', attendance: { breakfast: 920, lunch: 1100, snacks: 850, dinner: 1050 }, wasteKg: 35, sentimentScore: 4.2 },
  { day: 'Tuesday', breakfast: 'Puri Sabji, Halwa, Milk', lunch: 'Roti, Rajma Masala, Jeera Rice, Curd', snacks: 'Dhokla, Green Tea', dinner: 'Roti, Kadai Paneer, Dal Fry, Rice', attendance: { breakfast: 980, lunch: 1150, snacks: 720, dinner: 1110 }, wasteKg: 42, sentimentScore: 3.8 },
  { day: 'Wednesday', breakfast: 'Aloo Paratha, Curd, Butter', lunch: 'Roti, Chana Masala, Veg Pulao, Salad', snacks: 'Veg Cutlet, Tea', dinner: 'Roti, Chicken Curry (or Paneer Butter Masala), Rice', attendance: { breakfast: 1050, lunch: 1200, snacks: 900, dinner: 1190 }, wasteKg: 58, sentimentScore: 4.8 },
  { day: 'Thursday', breakfast: 'Upma, Coconut Chutney, Tea', lunch: 'Roti, Black Chana, Plain Rice, Raita', snacks: 'Bread Butter Toast, Milk', dinner: 'Puri, Shahi Paneer, Rice, Gulab Jamun', attendance: { breakfast: 890, lunch: 1040, snacks: 680, dinner: 1020 }, wasteKg: 28, sentimentScore: 4.0 },
  { day: 'Friday', breakfast: 'Bread Omelette / Veg Sandwich', lunch: 'Roti, Paneer Bhurji, Dal Makhani, Rice', snacks: 'Pakora, Tea', dinner: 'Veg Biryani, Salan, Onion Raita, Ice Cream', attendance: { breakfast: 960, lunch: 1130, snacks: 810, dinner: 1150 }, wasteKg: 49, sentimentScore: 4.5 },
  { day: 'Saturday', breakfast: 'Pancakes, Scrambled Eggs / Fruits', lunch: 'Roti, Soyabean Masala, Lemon Rice', snacks: 'Bhel Puri, Juice', dinner: 'Roti, Egg Curry (or Paneer Makhani), Rice', attendance: { breakfast: 810, lunch: 950, snacks: 600, dinner: 840 }, wasteKg: 22, sentimentScore: 3.9 },
  { day: 'Sunday', breakfast: 'Poha, Sev, Jalebi, Tea', lunch: 'Veg Fried Rice, Manchurian Gravy, Soup', snacks: 'Kachori, Coffee', dinner: 'Special Butter Naan, Dal Maharani, Rice, Custard', attendance: { breakfast: 900, lunch: 1020, snacks: 750, dinner: 990 }, wasteKg: 30, sentimentScore: 4.6 }
];

const initialSOSAlerts: SOSAlert[] = [];


export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<'Student' | 'Parent' | 'Warden' | 'Admin' | 'Security' | 'Maintenance'>('Admin');
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [leaves, setLeaves] = useState<LeaveRequest[]>(initialLeaves);
  const [visitors, setVisitors] = useState<VisitorRecord[]>(initialVisitors);
  const [complaints, setComplaints] = useState<ComplaintTicket[]>(initialComplaints);
  const [billing, setBilling] = useState<BillingInvoice[]>(initialBilling);
  const [messMenus] = useState<MessMenu[]>(initialMessMenus);
  const [sosAlerts, setSosAlerts] = useState<SOSAlert[]>(initialSOSAlerts);

  
  useEffect(() => {
    const timer = setInterval(() => {
      
      setVisitors(prev =>
        prev.map(v => {
          if (v.status === 'Checked-In' && v.checkInTime) {
            const checkInDate = new Date(v.checkInTime);
            const timeDiff = (new Date().getTime() - checkInDate.getTime()) / (1000 * 60 * 60);
            if (timeDiff > 3) {
              return { ...v, status: 'Overdue' };
            }
          }
          return v;
        })
      );
    }, 60000); 
    return () => clearInterval(timer);
  }, []);

  const changeRole = (newRole: typeof role) => {
    setRole(newRole);
  };

  
  const submitComplaint = (title: string, category: ComplaintTicket['category'], priority: ComplaintTicket['priority'], description: string, studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    
    const priorities = { Low: 15, Medium: 45, High: 75, Critical: 98 };
    const conf = Math.floor(Math.random() * 10) + priorities[priority];
    const reasoning = `AI Diagnostics: Automated classification routed this ticket to the ${category} queue. Auto-escalated to ${priority} based on room history metrics and keyword cluster matching. Priority evaluation confidence: ${Math.min(conf, 99)}%.`;

    const newTicket: ComplaintTicket = {
      id: `c${complaints.length + 1}`,
      studentName: student.name,
      rollNumber: student.rollNumber,
      roomNumber: student.roomNumber,
      blockName: student.block,
      title,
      category,
      priority,
      aiConfidence: Math.min(conf, 99),
      aiReasoning: reasoning,
      status: 'Open',
      createdDate: new Date().toISOString(),
      description,
      comments: [
        { sender: 'AI Diagnostics', text: `Auto-categorized as ${category} and flagged priority: ${priority}.`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      ]
    };

    setComplaints(prev => [newTicket, ...prev]);
  };

  const addCommentToComplaint = (id: string, text: string, sender: string) => {
    setComplaints(prev =>
      prev.map(c => {
        if (c.id === id) {
          return {
            ...c,
            comments: [...c.comments, { sender, text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]
          };
        }
        return c;
      })
    );
  };

  const updateComplaintStatus = (id: string, status: ComplaintTicket['status']) => {
    setComplaints(prev =>
      prev.map(c => {
        if (c.id === id) {
          return { ...c, status };
        }
        return c;
      })
    );
  };

  const submitLeaveRequest = (studentId: string, destination: string, purpose: string, departure: string, returnDate: string) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const newLeave: LeaveRequest = {
      id: `l${leaves.length + 1}`,
      studentId,
      studentName: student.name,
      rollNumber: student.rollNumber,
      roomNumber: student.roomNumber,
      destination,
      purpose,
      departureDate: departure,
      returnDate,
      parentApproval: 'Pending',
      wardenApproval: 'Pending',
      status: 'Pending Parent'
    };

    setLeaves(prev => [newLeave, ...prev]);
  };

  const updateParentApproval = (leaveId: string, status: 'Approved' | 'Denied') => {
    setLeaves(prev =>
      prev.map(l => {
        if (l.id === leaveId) {
          const wardenStatus = l.wardenApproval;
          let finalStatus: LeaveRequest['status'] = 'Pending Parent';
          if (status === 'Denied') finalStatus = 'Rejected';
          else if (status === 'Approved') {
            finalStatus = wardenStatus === 'Approved' ? 'Approved' : 'Pending Warden';
          }
          return { ...l, parentApproval: status, status: finalStatus };
        }
        return l;
      })
    );
  };

  const updateWardenApproval = (leaveId: string, status: 'Approved' | 'Denied') => {
    setLeaves(prev =>
      prev.map(l => {
        if (l.id === leaveId) {
          let finalStatus: LeaveRequest['status'] = 'Pending Warden';
          if (status === 'Denied') finalStatus = 'Rejected';
          else if (status === 'Approved') {
            finalStatus = 'Approved';
            
            setStudents(std => std.map(s => s.id === l.studentId ? { ...s, status: 'Out on Leave' } : s));
          }
          return { ...l, wardenApproval: status, status: finalStatus };
        }
        return l;
      })
    );
  };

  const preRegisterVisitor = (name: string, relation: string, idNumber: string, hostId: string, purpose: string) => {
    const host = students.find(s => s.id === hostId);
    if (!host) return;

    const newVisitor: VisitorRecord = {
      id: `v${visitors.length + 1}`,
      visitorName: name,
      relationship: relation,
      idNumber,
      hostName: host.name,
      hostRoll: host.rollNumber,
      hostRoom: host.roomNumber,
      purpose,
      checkInTime: '',
      checkOutTime: null,
      status: 'Pre-Registered'
    };

    setVisitors(prev => [newVisitor, ...prev]);
  };

  const checkInVisitor = (id: string) => {
    setVisitors(prev =>
      prev.map(v => {
        if (v.id === id) {
          return { ...v, status: 'Checked-In', checkInTime: new Date().toISOString() };
        }
        return v;
      })
    );
  };

  const checkOutVisitor = (id: string) => {
    setVisitors(prev =>
      prev.map(v => {
        if (v.id === id) {
          return { ...v, status: 'Checked-Out', checkOutTime: new Date().toISOString() };
        }
        return v;
      })
    );
  };

  const payInvoice = (invoiceId: string) => {
    setBilling(prev =>
      prev.map(b => (b.id === invoiceId ? { ...b, status: 'Paid' } : b))
    );
  };

  const triggerSOS = (studentId: string, type: SOSAlert['alertType']) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const newSOS: SOSAlert = {
      id: `sos${sosAlerts.length + 1}`,
      studentName: student.name,
      rollNumber: student.rollNumber,
      blockName: student.block,
      roomNumber: student.roomNumber,
      alertType: type,
      timestamp: new Date().toLocaleTimeString(),
      status: 'Active',
      timeline: [
        { title: `SOS Alert triggered by ${student.name}`, time: new Date().toLocaleTimeString() },
        { title: 'AI Broadcast issued to Block wardens & emergency medical response', time: new Date().toLocaleTimeString() }
      ]
    };

    setSosAlerts(prev => [newSOS, ...prev]);
  };

  const updateSOSStatus = (id: string, status: SOSAlert['status'], responder?: string) => {
    setSosAlerts(prev =>
      prev.map(sos => {
        if (sos.id === id) {
          const actionText = status === 'Responders Dispatched' 
            ? `Security Team (Led by ${responder}) Dispatched`
            : `SOS Alert resolved by Warden Admin`;
          return {
            ...sos,
            status,
            responderName: responder || sos.responderName,
            timeline: [...sos.timeline, { title: actionText, time: new Date().toLocaleTimeString() }]
          };
        }
        return sos;
      })
    );
  };

  const allocateRoom = (roomId: string, studentId: string, bedDesignation: string) => {
    
    setRooms(prevRooms =>
      prevRooms.map(r => {
        if (r.occupantIds.includes(studentId)) {
          return { ...r, occupantIds: r.occupantIds.filter(id => id !== studentId) };
        }
        return r;
      })
    );

    
    setRooms(prevRooms =>
      prevRooms.map(r => {
        if (r.id === roomId) {
          return { ...r, occupantIds: [...r.occupantIds, studentId] };
        }
        return r;
      })
    );

    
    setStudents(prevStudents =>
      prevStudents.map(s => {
        if (s.id === studentId) {
          const targetRoom = rooms.find(r => r.id === roomId);
          return {
            ...s,
            block: targetRoom?.blockName || s.block,
            roomNumber: targetRoom?.roomNumber || s.roomNumber,
            bedDesignation,
            status: 'In Hostel'
          };
        }
        return s;
      })
    );
  };

  const deallocateRoom = (studentId: string) => {
    setRooms(prevRooms =>
      prevRooms.map(r => {
        if (r.occupantIds.includes(studentId)) {
          return { ...r, occupantIds: r.occupantIds.filter(id => id !== studentId) };
        }
        return r;
      })
    );

    setStudents(prevStudents =>
      prevStudents.map(s => {
        if (s.id === studentId) {
          return { ...s, block: '', roomNumber: '', bedDesignation: '', status: 'Checked Out' };
        }
        return s;
      })
    );
  };

  return (
    <AppContext.Provider
      value={{
        role,
        changeRole,
        students,
        rooms,
        leaves,
        visitors,
        complaints,
        billing,
        messMenus,
        sosAlerts,
        submitComplaint,
        addCommentToComplaint,
        updateComplaintStatus,
        submitLeaveRequest,
        updateParentApproval,
        updateWardenApproval,
        preRegisterVisitor,
        checkInVisitor,
        checkOutVisitor,
        payInvoice,
        triggerSOS,
        updateSOSStatus,
        allocateRoom,
        deallocateRoom
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
