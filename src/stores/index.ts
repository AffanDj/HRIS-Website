import { ref, watch } from 'vue'

const savedAuth = localStorage.getItem('nexus_auth')
export const isAuthenticated = ref(savedAuth === 'true')

export const login = () => {
    isAuthenticated.value = true,
    localStorage.setItem('nexus_auth', 'true')
}

export const logout = () => {
    isAuthenticated.value = false,
    localStorage.removeItem('nexus_auth')
}

export interface Employee {
    id: number;
    name: string;
    email: string;
    position: string;
    department: string;
    status: string;
}

export interface AttendanceLog {
    id: number;
    date: string | undefined;
    name: string;
    checkIn: string;
    checkOut: string | null;
    location: string;
    status: string;
}

export interface LeaveRequest {
    id: number;
    name: string;
    position: string;
    department: string;
    type: string;
    dateRange: string;
    status: 'Menunggu' | 'Disetujui' | 'Ditolak';
    rejectReason?: string;
}

export interface BonusRecord {
    id: number;
    title: string;
    amount: number;
    date: string;
    status: 'Dibayarkan' | 'Terjadwal';
}

export interface PayslipRecord {
    id: number;
    period: string;
    baseSalary: number;
    totalAllowance: number;
    totalBonus: number;
    totalDeduction: number;
    netSalary: number;
    status: 'Lunas' | 'Diproses';
    paidAt: string;
}

export interface EmployeePayroll {
    employeeId: number;
    baseSalary: number;
    transportAllowance: number;
    mealAllowance: number;
    bpjsDeduction: number;
    taxDeduction: number;
    bankName: string;
    bankAccount: string;
    bonuses: BonusRecord[];
    payslips: PayslipRecord[];
}

const today = new Date().toISOString().split('T')[0]
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

const defaultEmployees = ref([
    { id: 1, name: "Giacobo Soda", email: "gsoda0@artisteer.com", position: "Analog Circuit Design manager", department: "Human Resources", status: "Cuti" },
    { id: 2, name: "Venus Ramme", email: "vramme1@nba.com", position: "VP Sales", department: "Product Management", status: "Resign" },
    { id: 3, name: "Rowe O'Hogertie", email: "rohogertie2@shop-pro.jp", position: "Assistant Manager", department: "Human Resources", status: "Aktif" },
    { id: 4, name: "Marietta Renouf", email: "mrenouf3@census.gov", position: "Food Chemist", department: "Support", status: "Cuti" },
    { id: 5, name: "Lilas Nestoruk", email: "lnestoruk4@dagondesign.com", position: "Compensation Analyst", department: "Engineering", status: "Cuti" },
    { id: 6, name: "Reed Kirtland", email: "rkirtland5@admin.ch", position: "Quality Engineer", department: "Product Management", status: "Resign" },
    { id: 7, name: "Augustine Driscoll", email: "adriscoll6@multiply.com", position: "Speech Pathologist", department: "Human Resources", status: "Cuti" },
    { id: 8, name: "Tomlin Blofield", email: "tblofield7@moonfruit.com", position: "Librarian", department: "Marketing", status: "Resign" },
    { id: 9, name: "Maxim Bexley", email: "mbexley8@51.la", position: "Paralegal", department: "Support", status: "Cuti" },
    { id: 10, name: "Aubrey Nuttall", email: "anuttall9@jimdo.com", position: "Human Resources Manager", department: "Engineering", status: "Resign" },
    { id: 11, name: "Mil Bruhke", email: "mbruhkea@delicious.com", position: "Engineer I", department: "Marketing", status: "Resign" },
    { id: 12, name: "Crawford Delion", email: "cdelionb@pbs.org", position: "Safety Technician IV", department: "Product Management", status: "Resign" },
    { id: 13, name: "Sandi Etock", email: "setockc@usnews.com", position: "Senior Editor", department: "Business Development", status: "Aktif" },
    { id: 14, name: "Darius Godwin", email: "dgodwind@cafepress.com", position: "Research Nurse", department: "Legal", status: "Resign" },
    { id: 15, name: "Tedman Prebble", email: "tprebblee@reuters.com", position: "Assistant Professor", department: "Training", status: "Cuti" },
    { id: 16, name: "Irina Gager", email: "igagerf@geocities.jp", position: "Speech Pathologist", department: "Services", status: "Cuti" },
    { id: 17, name: "Bidget Fockes", email: "bfockesg@dyndns.org", position: "Help Desk Operator", department: "Legal", status: "Resign" },
    { id: 18, name: "Grissel Somerset", email: "gsomerseth@blogtalkradio.com", position: "Information Systems Manager", department: "Engineering", status: "Resign" },
    { id: 19, name: "Mavra Witsey", email: "mwitseyi@squarespace.com", position: "Financial Advisor", department: "Marketing", status: "Resign" },
    { id: 20, name: "Heda Hammett", email: "hhammettj@mail.ru", position: "Assistant Manager", department: "Product Management", status: "Aktif" },
    { id: 21, name: "Broderick Measey", email: "bmeaseyk@cam.ac.uk", position: "Office Assistant I", department: "Accounting", status: "Cuti" },
    { id: 22, name: "Nettie Flori", email: "nfloril@histats.com", position: "Sales Representative", department: "Engineering", status: "Cuti" },
    { id: 23, name: "Grover Winterborne", email: "gwinterbornem@ted.com", position: "Senior Sales Associate", department: "Marketing", status: "Resign" },
    { id: 24, name: "Ky Glasscoe", email: "kglasscoen@usa.gov", position: "Assistant Media Planner", department: "Human Resources", status: "Aktif" },
    { id: 25, name: "Emogene Riddoch", email: "eriddocho@shutterfly.com", position: "Computer Systems Analyst I", department: "Services", status: "Resign" },
    { id: 26, name: "Jimmy Duerdin", email: "jduerdinp@cbslocal.com", position: "Clinical Specialist", department: "Sales", status: "Cuti" },
    { id: 27, name: "Elnora Jencken", email: "ejenckenq@storify.com", position: "Sales Representative", department: "Sales", status: "Aktif" },
    { id: 28, name: "Ira Aglione", email: "iaglioner@sphinn.com", position: "Chief Design Engineer", department: "Human Resources", status: "Resign" },
    { id: 29, name: "Den Boothroyd", email: "dboothroyds@oakley.com", position: "Web Designer I", department: "Accounting", status: "Resign" },
    { id: 30, name: "Doralyn Tunn", email: "dtunnt@dailymail.co.uk", position: "Clinical Specialist", department: "Accounting", status: "Aktif" },
    { id: 31, name: "Georgine Braferton", email: "gbrafertonu@google.com", position: "Cost Accountant", department: "Business Development", status: "Aktif" },
    { id: 32, name: "Sasha Leatt", email: "sleattv@studiopress.com", position: "Social Worker", department: "Services", status: "Resign" },
    { id: 33, name: "Evvie Benez", email: "ebenezw@ezinearticles.com", position: "Compensation Analyst", department: "Support", status: "Aktif" },
    { id: 34, name: "Edlin Cicerone", email: "eciceronex@ebay.co.uk", position: "Sales Associate", department: "Training", status: "Resign" },
    { id: 35, name: "Dore Brenton", email: "dbrentony@cornell.edu", position: "Programmer II", department: "Services", status: "Resign" },
    { id: 36, name: "Lissi Hassard", email: "lhassardz@java.com", position: "Teacher", department: "Legal", status: "Cuti" },
    { id: 37, name: "Valentia Wyne", email: "vwyne10@japanpost.jp", position: "Staff Accountant II", department: "Accounting", status: "Cuti" },
    { id: 38, name: "Fredericka O'Keeffe", email: "fokeeffe11@ifeng.com", position: "GIS Technical Architect", department: "Training", status: "Cuti" },
    { id: 39, name: "Livvy Goulbourne", email: "lgoulbourne12@i2i.jp", position: "VP Product Management", department: "Services", status: "Aktif" },
    { id: 40, name: "Gwendolen Leveritt", email: "gleveritt13@japanpost.jp", position: "Civil Engineer", department: "Sales", status: "Resign" },
    { id: 41, name: "Johnnie Cruddas", email: "jcruddas14@example.com", position: "Legal Assistant", department: "Engineering", status: "Aktif" },
    { id: 42, name: "Cleve Jedrzej", email: "cjedrzej15@ycombinator.com", position: "Electrical Engineer", department: "Sales", status: "Resign" },
    { id: 43, name: "Saunders Bremmell", email: "sbremmell16@issuu.com", position: "Assistant Manager", department: "Engineering", status: "Cuti" },
    { id: 44, name: "Diandra Ebben", email: "debben17@sciencedirect.com", position: "Business Systems Development Analyst", department: "Human Resources", status: "Resign" },
    { id: 45, name: "Vilma Gynni", email: "vgynni18@weather.com", position: "Geological Engineer", department: "Product Management", status: "Cuti" },
    { id: 46, name: "Maxine Heater", email: "mheater19@dmoz.org", position: "Structural Engineer", department: "Engineering", status: "Resign" },
    { id: 47, name: "Howard Dericut", email: "hdericut1a@mozilla.com", position: "Legal Assistant", department: "Research and Development", status: "Resign" },
    { id: 48, name: "Glyn Somerled", email: "gsomerled1b@deliciousdays.com", position: "Project Manager", department: "Services", status: "Aktif" },
    { id: 49, name: "Melina Deighan", email: "mdeighan1c@eventbrite.com", position: "General Manager", department: "Product Management", status: "Cuti" },
    { id: 50, name: "Francis Flacke", email: "fflacke1d@mapquest.com", position: "VP Sales", department: "Services", status: "Aktif" },
    { id: 51, name: "Andree Cristofvao", email: "acristofvao1e@etsy.com", position: "Web Designer III", department: "Engineering", status: "Resign" },
    { id: 52, name: "Hillary Khan", email: "hkhan1f@msu.edu", position: "Chemical Engineer", department: "Services", status: "Cuti" },
    { id: 53, name: "Elmo Gother", email: "egother1g@slideshare.net", position: "Systems Administrator II", department: "Support", status: "Aktif" },
    { id: 54, name: "Karie Burgne", email: "kburgne1h@shinystat.com", position: "Cost Accountant", department: "Research and Development", status: "Resign" },
    { id: 55, name: "Sibby Jackman", email: "sjackman1i@huffingtonpost.com", position: "Research Nurse", department: "Research and Development", status: "Aktif" },
    { id: 56, name: "Lucien Jowitt", email: "ljowitt1j@w3.org", position: "Sales Representative", department: "Training", status: "Cuti" },
    { id: 57, name: "Marsh Blanpein", email: "mblanpein1k@bbb.org", position: "Payment Adjustment Coordinator", department: "Business Development", status: "Resign" },
    { id: 58, name: "Baryram Nussen", email: "bnussen1l@ehow.com", position: "Professor", department: "Training", status: "Aktif" },
    { id: 59, name: "Dianna Stuffins", email: "dstuffins1m@squarespace.com", position: "Automation Specialist IV", department: "Marketing", status: "Aktif" },
    { id: 60, name: "Natalina Seeking", email: "nseeking1n@chronoengine.com", position: "Human Resources Manager", department: "Business Development", status: "Cuti" },
    { id: 61, name: "Stavros Claridge", email: "sclaridge1o@comcast.net", position: "Web Developer III", department: "Business Development", status: "Aktif" },
    { id: 62, name: "Dawn Strange", email: "dstrange1p@vimeo.com", position: "Help Desk Operator", department: "Support", status: "Cuti" },
    { id: 63, name: "Toiboid Bagnell", email: "tbagnell1q@fc2.com", position: "Marketing Assistant", department: "Accounting", status: "Cuti" },
    { id: 64, name: "Rowney Goodrich", email: "rgoodrich1r@seattletimes.com", position: "Structural Engineer", department: "Training", status: "Aktif" },
    { id: 65, name: "Giacopo Whyffen", email: "gwhyffen1s@constantcontact.com", position: "Chemical Engineer", department: "Services", status: "Cuti" },
    { id: 66, name: "Shaun Rotlauf", email: "srotlauf1t@dmoz.org", position: "Administrative Assistant I", department: "Accounting", status: "Cuti" },
    { id: 67, name: "Hermione Bloxam", email: "hbloxam1u@drupal.org", position: "Senior Quality Engineer", department: "Human Resources", status: "Cuti" },
    { id: 68, name: "Malena Prebble", email: "mprebble1v@symantec.com", position: "Dental Hygienist", department: "Services", status: "Cuti" },
    { id: 69, name: "Darrick Bolam", email: "dbolam1w@e-recht24.de", position: "Assistant Professor", department: "Training", status: "Aktif" },
    { id: 70, name: "Enrika Burker", email: "eburker1x@intel.com", position: "Senior Financial Analyst", department: "Product Management", status: "Resign" },
    { id: 71, name: "Blondy MacGlory", email: "bmacglory1y@blogtalkradio.com", position: "Junior Executive", department: "Sales", status: "Resign" },
    { id: 72, name: "Randee Damrell", email: "rdamrell1z@liveinternet.ru", position: "VP Quality Control", department: "Legal", status: "Cuti" },
    { id: 73, name: "Jaime Harrison", email: "jharrison20@com.com", position: "VP Accounting", department: "Training", status: "Resign" },
    { id: 74, name: "Nev Tapton", email: "ntapton21@unblog.fr", position: "Analog Circuit Design manager", department: "Product Management", status: "Cuti" },
    { id: 75, name: "Sheeree Sunderland", email: "ssunderland22@surveymonkey.com", position: "Desktop Support Technician", department: "Sales", status: "Resign" },
    { id: 76, name: "Lora Winslade", email: "lwinslade23@cdc.gov", position: "Graphic Designer", department: "Marketing", status: "Resign" },
    { id: 77, name: "Ches Scohier", email: "cscohier24@lulu.com", position: "Internal Auditor", department: "Business Development", status: "Aktif" },
    { id: 78, name: "Dorise Lomasny", email: "dlomasny25@cnet.com", position: "Librarian", department: "Accounting", status: "Resign" },
    { id: 79, name: "Persis Ewings", email: "pewings26@wisc.edu", position: "Automation Specialist III", department: "Research and Development", status: "Resign" },
    { id: 80, name: "Neill Erni", email: "nerni27@livejournal.com", position: "Product Engineer", department: "Services", status: "Resign" },
    { id: 81, name: "Norina Fleg", email: "nfleg28@infoseek.co.jp", position: "Human Resources Assistant I", department: "Business Development", status: "Resign" },
    { id: 82, name: "Gerrilee Paice", email: "gpaice29@mail.ru", position: "Nurse Practicioner", department: "Legal", status: "Aktif" },
    { id: 83, name: "Kinnie Epple", email: "kepple2a@oakley.com", position: "Quality Engineer", department: "Human Resources", status: "Resign" },
    { id: 84, name: "Susannah Kenner", email: "skenner2b@a8.net", position: "Budget/Accounting Analyst II", department: "Marketing", status: "Resign" },
    { id: 85, name: "Juieta De'Ath", email: "jdeath2c@java.com", position: "Environmental Specialist", department: "Accounting", status: "Cuti" },
    { id: 86, name: "Sumner Pretley", email: "spretley2d@columbia.edu", position: "Computer Systems Analyst IV", department: "Support", status: "Cuti" },
    { id: 87, name: "Afton Jorioz", email: "ajorioz2e@blogspot.com", position: "Engineer II", department: "Research and Development", status: "Cuti" },
    { id: 88, name: "Angelika Brisard", email: "abrisard2f@slate.com", position: "Analyst Programmer", department: "Research and Development", status: "Aktif" },
    { id: 89, name: "Fenelia Beeze", email: "fbeeze2g@vistaprint.com", position: "Accountant I", department: "Accounting", status: "Cuti" },
    { id: 90, name: "Rikki Cleen", email: "rcleen2h@123-reg.co.uk", position: "Dental Hygienist", department: "Accounting", status: "Aktif" },
    { id: 91, name: "Hillard Clowney", email: "hclowney2i@slideshare.net", position: "Registered Nurse", department: "Services", status: "Cuti" },
    { id: 92, name: "Godfree Farge", email: "gfarge2j@cdc.gov", position: "Community Outreach Specialist", department: "Sales", status: "Aktif" },
    { id: 93, name: "Olly Give", email: "ogive2k@tiny.cc", position: "Executive Secretary", department: "Business Development", status: "Cuti" },
    { id: 94, name: "Marguerite Seegar", email: "mseegar2l@redcross.org", position: "Senior Sales Associate", department: "Research and Development", status: "Resign" },
    { id: 95, name: "Lane Ladlow", email: "lladlow2m@marketwatch.com", position: "Senior Cost Accountant", department: "Product Management", status: "Cuti" },
    { id: 96, name: "Zora Gircke", email: "zgircke2n@arstechnica.com", position: "Electrical Engineer", department: "Support", status: "Aktif" },
    { id: 97, name: "Meg Paddison", email: "mpaddison2o@tripod.com", position: "Technical Writer", department: "Marketing", status: "Resign" },
    { id: 98, name: "Korey Gabitis", email: "kgabitis2p@mlb.com", position: "Statistician I", department: "Training", status: "Cuti" },
    { id: 99, name: "Melanie Bratton", email: "mbratton2q@nytimes.com", position: "Community Outreach Specialist", department: "Accounting", status: "Aktif" },
    { id: 100, name: "Candie Prestland", email: "cprestland2r@jimdo.com", position: "Operator", department: "Services", status: "Resign" },
])

const defaultAttendanceLogs = ref<AttendanceLog[]>([
    { id: 1, date: '2026-10-23', name: 'Giacobo Soda', checkIn: '07:48', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 2, date: '2026-10-21', name: 'Giacobo Soda', checkIn: '08:03', checkOut: '17:07', location: 'Tangerang (WFH)', status: 'Terlambat' },
    { id: 3, date: '2026-10-19', name: 'Giacobo Soda', checkIn: '07:54', checkOut: '17:14', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 4, date: today, name: 'Giacobo Soda', checkIn: '07:57', checkOut: '17:05', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 5, date: '2026-10-23', name: 'Venus Ramme', checkIn: '08:05', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Terlambat' },
    { id: 6, date: '2026-10-21', name: 'Venus Ramme', checkIn: '07:56', checkOut: '17:11', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 7, date: '2026-10-19', name: 'Venus Ramme', checkIn: '07:59', checkOut: '17:02', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 9, date: '2026-10-23', name: "Rowe O'Hogertie", checkIn: '07:58', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 10, date: '2026-10-21', name: "Rowe O'Hogertie", checkIn: '07:48', checkOut: '17:15', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 11, date: '2026-10-19', name: "Rowe O'Hogertie", checkIn: '08:11', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 12, date: today, name: "Rowe O'Hogertie", checkIn: '07:52', checkOut: '17:06', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },

    { id: 13, date: '2026-10-23', name: 'Marietta Renouf', checkIn: '07:50', checkOut: '17:12', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 14, date: '2026-10-21', name: 'Marietta Renouf', checkIn: '08:16', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 15, date: '2026-10-19', name: 'Marietta Renouf', checkIn: '07:55', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 16, date: today, name: 'Marietta Renouf', checkIn: '08:02', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Terlambat' },

    { id: 17, date: '2026-10-23', name: 'Lilas Nestoruk', checkIn: '08:09', checkOut: '17:01', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 18, date: '2026-10-21', name: 'Lilas Nestoruk', checkIn: '07:53', checkOut: '17:13', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 19, date: '2026-10-19', name: 'Lilas Nestoruk', checkIn: '07:47', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 20, date: today, name: 'Lilas Nestoruk', checkIn: '08:14', checkOut: '17:10', location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 21, date: '2026-10-23', name: 'Reed Kirtland', checkIn: '07:56', checkOut: '17:05', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 22, date: '2026-10-21', name: 'Reed Kirtland', checkIn: '08:07', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 23, date: '2026-10-19', name: 'Reed Kirtland', checkIn: '07:51', checkOut: '17:08', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 25, date: '2026-10-23', name: 'Augustine Driscoll', checkIn: '08:12', checkOut: '17:07', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 26, date: '2026-10-21', name: 'Augustine Driscoll', checkIn: '07:49', checkOut: '17:04', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 27, date: '2026-10-19', name: 'Augustine Driscoll', checkIn: '07:57', checkOut: null, location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 28, date: today, name: 'Augustine Driscoll', checkIn: '08:05', checkOut: '17:11', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },

    { id: 29, date: '2026-10-23', name: 'Tomlin Blofield', checkIn: '07:52', checkOut: '17:03', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 30, date: '2026-10-21', name: 'Tomlin Blofield', checkIn: '08:18', checkOut: '17:09', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 31, date: '2026-10-19', name: 'Tomlin Blofield', checkIn: '07:48', checkOut: '17:14', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },

    { id: 33, date: '2026-10-23', name: 'Maxim Bexley', checkIn: '08:06', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 34, date: '2026-10-21', name: 'Maxim Bexley', checkIn: '07:54', checkOut: '17:12', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 35, date: '2026-10-19', name: 'Maxim Bexley', checkIn: '08:01', checkOut: '17:06', location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },
    { id: 36, date: today, name: 'Maxim Bexley', checkIn: '07:50', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 37, date: '2026-10-23', name: 'Aubrey Nuttall', checkIn: '07:47', checkOut: '17:10', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 38, date: '2026-10-21', name: 'Aubrey Nuttall', checkIn: '08:13', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 39, date: '2026-10-19', name: 'Aubrey Nuttall', checkIn: '07:58', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 41, date: '2026-10-23', name: 'Mil Bruhke', checkIn: '08:10', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 42, date: '2026-10-21', name: 'Mil Bruhke', checkIn: '07:51', checkOut: '17:04', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 43, date: '2026-10-19', name: 'Mil Bruhke', checkIn: '07:56', checkOut: null, location: 'Tangerang (WFH)', status: 'Tepat Waktu' },

    { id: 45, date: '2026-10-23', name: 'Crawford Delion', checkIn: '07:49', checkOut: '17:02', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 46, date: '2026-10-21', name: 'Crawford Delion', checkIn: '08:04', checkOut: '17:11', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 47, date: '2026-10-19', name: 'Crawford Delion', checkIn: '07:55', checkOut: '17:07', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },

    { id: 49, date: '2026-10-23', name: 'Sandi Etock', checkIn: '08:16', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 50, date: '2026-10-21', name: 'Sandi Etock', checkIn: '07:57', checkOut: '17:06', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 51, date: '2026-10-19', name: 'Sandi Etock', checkIn: '07:52', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 52, date: today, name: 'Sandi Etock', checkIn: '08:03', checkOut: '17:12', location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 53, date: '2026-10-23', name: 'Darius Godwin', checkIn: '07:54', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 54, date: '2026-10-21', name: 'Darius Godwin', checkIn: '08:11', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 55, date: '2026-10-19', name: 'Darius Godwin', checkIn: '07:50', checkOut: '17:14', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 57, date: '2026-10-23', name: 'Tedman Prebble', checkIn: '08:07', checkOut: '17:04', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 58, date: '2026-10-21', name: 'Tedman Prebble', checkIn: '07:48', checkOut: '17:10', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 59, date: '2026-10-19', name: 'Tedman Prebble', checkIn: '07:56', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 60, date: today, name: 'Tedman Prebble', checkIn: '08:14', checkOut: '17:08', location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 61, date: '2026-10-23', name: 'Irina Gager', checkIn: '07:53', checkOut: '17:06', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 62, date: '2026-10-21', name: 'Irina Gager', checkIn: '08:02', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 63, date: '2026-10-19', name: 'Irina Gager', checkIn: '07:49', checkOut: '17:11', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 64, date: today, name: 'Irina Gager', checkIn: '07:58', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 65, date: '2026-10-23', name: 'Bidget Fockes', checkIn: '08:09', checkOut: '17:07', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 66, date: '2026-10-21', name: 'Bidget Fockes', checkIn: '07:55', checkOut: '17:12', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 67, date: '2026-10-19', name: 'Bidget Fockes', checkIn: '07:51', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 69, date: '2026-10-23', name: 'Grissel Somerset', checkIn: '07:48', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 70, date: '2026-10-21', name: 'Grissel Somerset', checkIn: '08:15', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 71, date: '2026-10-19', name: 'Grissel Somerset', checkIn: '07:57', checkOut: '17:10', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 73, date: '2026-10-23', name: 'Mavra Witsey', checkIn: '08:03', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 74, date: '2026-10-21', name: 'Mavra Witsey', checkIn: '07:50', checkOut: '17:13', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 75, date: '2026-10-19', name: 'Mavra Witsey', checkIn: '07:59', checkOut: '17:02', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 77, date: '2026-10-23', name: 'Heda Hammett', checkIn: '07:56', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 78, date: '2026-10-21', name: 'Heda Hammett', checkIn: '08:08', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 79, date: '2026-10-19', name: 'Heda Hammett', checkIn: '07:49', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 80, date: today, name: 'Heda Hammett', checkIn: '07:54', checkOut: '17:11', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },

    { id: 81, date: '2026-10-23', name: 'Broderick Measey', checkIn: '08:17', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 82, date: '2026-10-21', name: 'Broderick Measey', checkIn: '07:52', checkOut: '17:08', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 83, date: '2026-10-19', name: 'Broderick Measey', checkIn: '07:58', checkOut: '17:14', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 84, date: today, name: 'Broderick Measey', checkIn: '08:05', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 85, date: '2026-10-23', name: 'Nettie Flori', checkIn: '07:51', checkOut: '17:06', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 86, date: '2026-10-21', name: 'Nettie Flori', checkIn: '08:04', checkOut: '17:10', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 87, date: '2026-10-19', name: 'Nettie Flori', checkIn: '07:47', checkOut: '17:02', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 88, date: today, name: 'Nettie Flori', checkIn: '07:55', checkOut: '17:07', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 89, date: '2026-10-23', name: 'Grover Winterborne', checkIn: '08:11', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 90, date: '2026-10-21', name: 'Grover Winterborne', checkIn: '07:54', checkOut: '17:05', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 91, date: '2026-10-19', name: 'Grover Winterborne', checkIn: '08:01', checkOut: '17:12', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },

    { id: 93, date: '2026-10-23', name: 'Ky Glasscoe', checkIn: '07:49', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 94, date: '2026-10-21', name: 'Ky Glasscoe', checkIn: '08:13', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 95, date: '2026-10-19', name: 'Ky Glasscoe', checkIn: '07:56', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 96, date: today, name: 'Ky Glasscoe', checkIn: '07:53', checkOut: '17:11', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 97, date: '2026-10-23', name: 'Emogene Riddoch', checkIn: '08:06', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 98, date: '2026-10-21', name: 'Emogene Riddoch', checkIn: '07:48', checkOut: '17:03', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 99, date: '2026-10-19', name: 'Emogene Riddoch', checkIn: '07:59', checkOut: '17:13', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 101, date: '2026-10-23', name: 'Jimmy Duerdin', checkIn: '07:52', checkOut: '17:05', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 102, date: '2026-10-21', name: 'Jimmy Duerdin', checkIn: '08:08', checkOut: '17:09', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 103, date: '2026-10-19', name: 'Jimmy Duerdin', checkIn: '07:47', checkOut: '17:02', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 104, date: today, name: 'Jimmy Duerdin', checkIn: '07:58', checkOut: '17:14', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 105, date: '2026-10-23', name: 'Elnora Jencken', checkIn: '08:14', checkOut: '17:06', location: 'Tangerang (WFH)', status: 'Terlambat' },
    { id: 106, date: '2026-10-21', name: 'Elnora Jencken', checkIn: '07:55', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 107, date: '2026-10-19', name: 'Elnora Jencken', checkIn: '07:51', checkOut: '17:08', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 108, date: today, name: 'Elnora Jencken', checkIn: '08:03', checkOut: '17:10', location: 'Tangerang (WFH)', status: 'Terlambat' },

    { id: 109, date: '2026-10-23', name: 'Ira Aglione', checkIn: '07:50', checkOut: '17:07', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 110, date: '2026-10-21', name: 'Ira Aglione', checkIn: '08:12', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Terlambat' },
    { id: 111, date: '2026-10-19', name: 'Ira Aglione', checkIn: '07:57', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 113, date: '2026-10-23', name: 'Den Boothroyd', checkIn: '08:09', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 114, date: '2026-10-21', name: 'Den Boothroyd', checkIn: '07:53', checkOut: '17:11', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 115, date: '2026-10-19', name: 'Den Boothroyd', checkIn: '07:48', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 117, date: '2026-10-23', name: 'Doralyn Tunn', checkIn: '07:55', checkOut: '17:08', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 118, date: '2026-10-21', name: 'Doralyn Tunn', checkIn: '08:05', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 119, date: '2026-10-19', name: 'Doralyn Tunn', checkIn: '07:52', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 120, date: today, name: 'Doralyn Tunn', checkIn: '07:58', checkOut: '17:13', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 121, date: '2026-10-23', name: 'Georgine Braferton', checkIn: '08:18', checkOut: '17:04', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 122, date: '2026-10-21', name: 'Georgine Braferton', checkIn: '07:50', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 123, date: '2026-10-19', name: 'Georgine Braferton', checkIn: '07:56', checkOut: '17:02', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 124, date: today, name: 'Georgine Braferton', checkIn: '08:04', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 125, date: '2026-10-23', name: 'Sasha Leatt', checkIn: '07:48', checkOut: '17:06', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 126, date: '2026-10-21', name: 'Sasha Leatt', checkIn: '08:10', checkOut: '17:12', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 127, date: '2026-10-19', name: 'Sasha Leatt', checkIn: '07:54', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 129, date: '2026-10-23', name: 'Evvie Benez', checkIn: '08:03', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 130, date: '2026-10-21', name: 'Evvie Benez', checkIn: '07:52', checkOut: '17:03', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 131, date: '2026-10-19', name: 'Evvie Benez', checkIn: '07:49', checkOut: '17:11', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 132, date: today, name: 'Evvie Benez', checkIn: '08:15', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 133, date: '2026-10-23', name: 'Edlin Cicerone', checkIn: '07:57', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 134, date: '2026-10-21', name: 'Edlin Cicerone', checkIn: '08:06', checkOut: '17:10', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 135, date: '2026-10-19', name: 'Edlin Cicerone', checkIn: '07:51', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 137, date: '2026-10-23', name: 'Dore Brenton', checkIn: '08:13', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 138, date: '2026-10-21', name: 'Dore Brenton', checkIn: '07:48', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 139, date: '2026-10-19', name: 'Dore Brenton', checkIn: '07:59', checkOut: '17:13', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 141, date: '2026-10-23', name: 'Lissi Hassard', checkIn: '07:53', checkOut: '17:02', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 142, date: '2026-10-21', name: 'Lissi Hassard', checkIn: '08:17', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 143, date: '2026-10-19', name: 'Lissi Hassard', checkIn: '07:56', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 144, date: today, name: 'Lissi Hassard', checkIn: '07:50', checkOut: '17:12', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 145, date: '2026-10-23', name: 'Valentia Wyne', checkIn: '08:09', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 146, date: '2026-10-21', name: 'Valentia Wyne', checkIn: '07:54', checkOut: '17:03', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 147, date: '2026-10-19', name: 'Valentia Wyne', checkIn: '07:47', checkOut: '17:10', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 148, date: today, name: 'Valentia Wyne', checkIn: '08:02', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 149, date: '2026-10-23', name: "Fredericka O'Keeffe", checkIn: '07:51', checkOut: '17:05', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 150, date: '2026-10-21', name: "Fredericka O'Keeffe", checkIn: '08:12', checkOut: '17:09', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 151, date: '2026-10-19', name: "Fredericka O'Keeffe", checkIn: '07:58', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 152, date: today, name: "Fredericka O'Keeffe", checkIn: '07:49', checkOut: '17:14', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 153, date: '2026-10-23', name: 'Livvy Goulbourne', checkIn: '08:04', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 154, date: '2026-10-21', name: 'Livvy Goulbourne', checkIn: '07:52', checkOut: '17:11', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 155, date: '2026-10-19', name: 'Livvy Goulbourne', checkIn: '07:55', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 156, date: today, name: 'Livvy Goulbourne', checkIn: '08:16', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 157, date: '2026-10-23', name: 'Gwendolen Leveritt', checkIn: '07:48', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 158, date: '2026-10-21', name: 'Gwendolen Leveritt', checkIn: '08:07', checkOut: '17:04', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 159, date: '2026-10-19', name: 'Gwendolen Leveritt', checkIn: '07:53', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 161, date: '2026-10-23', name: 'Johnnie Cruddas', checkIn: '08:11', checkOut: '17:02', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 162, date: '2026-10-21', name: 'Johnnie Cruddas', checkIn: '07:50', checkOut: '17:08', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 163, date: '2026-10-19', name: 'Johnnie Cruddas', checkIn: '07:57', checkOut: '17:12', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 164, date: today, name: 'Johnnie Cruddas', checkIn: '08:05', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 165, date: '2026-10-23', name: 'Cleve Jedrzej', checkIn: '07:55', checkOut: '17:06', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 166, date: '2026-10-21', name: 'Cleve Jedrzej', checkIn: '08:14', checkOut: '17:10', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 167, date: '2026-10-19', name: 'Cleve Jedrzej', checkIn: '07:49', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 169, date: '2026-10-23', name: 'Saunders Bremmell', checkIn: '08:08', checkOut: '17:04', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 170, date: '2026-10-21', name: 'Saunders Bremmell', checkIn: '07:58', checkOut: '17:13', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 171, date: '2026-10-19', name: 'Saunders Bremmell', checkIn: '07:54', checkOut: '17:07', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 172, date: today, name: 'Saunders Bremmell', checkIn: '08:03', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 173, date: '2026-10-23', name: 'Diandra Ebben', checkIn: '07:47', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 174, date: '2026-10-21', name: 'Diandra Ebben', checkIn: '08:06', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 175, date: '2026-10-19', name: 'Diandra Ebben', checkIn: '07:56', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 177, date: '2026-10-23', name: 'Vilma Gynni', checkIn: '08:15', checkOut: '17:07', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 178, date: '2026-10-21', name: 'Vilma Gynni', checkIn: '07:53', checkOut: '17:02', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 179, date: '2026-10-19', name: 'Vilma Gynni', checkIn: '07:48', checkOut: '17:10', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 180, date: today, name: 'Vilma Gynni', checkIn: '08:09', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 181, date: '2026-10-23', name: 'Maxine Heater', checkIn: '07:59', checkOut: '17:06', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 182, date: '2026-10-21', name: 'Maxine Heater', checkIn: '08:02', checkOut: '17:12', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 183, date: '2026-10-19', name: 'Maxine Heater', checkIn: '07:51', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 185, date: '2026-10-23', name: 'Howard Dericut', checkIn: '08:10', checkOut: '17:08', location: 'Tangerang (WFH)', status: 'Terlambat' },
    { id: 186, date: '2026-10-21', name: 'Howard Dericut', checkIn: '07:49', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 187, date: '2026-10-19', name: 'Howard Dericut', checkIn: '07:57', checkOut: '17:11', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 189, date: '2026-10-23', name: 'Glyn Somerled', checkIn: '07:52', checkOut: '17:05', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 190, date: '2026-10-21', name: 'Glyn Somerled', checkIn: '08:13', checkOut: '17:09', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 191, date: '2026-10-19', name: 'Glyn Somerled', checkIn: '07:50', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 192, date: today, name: 'Glyn Somerled', checkIn: '07:58', checkOut: '17:07', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 193, date: '2026-10-23', name: 'Melina Deighan', checkIn: '08:07', checkOut: '17:04', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 194, date: '2026-10-21', name: 'Melina Deighan', checkIn: '07:54', checkOut: '17:10', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 195, date: '2026-10-19', name: 'Melina Deighan', checkIn: '07:48', checkOut: '17:13', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 196, date: today, name: 'Melina Deighan', checkIn: '08:16', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 197, date: '2026-10-23', name: 'Francis Flacke', checkIn: '07:56', checkOut: '17:08', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 198, date: '2026-10-21', name: 'Francis Flacke', checkIn: '08:05', checkOut: '17:02', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 199, date: '2026-10-19', name: 'Francis Flacke', checkIn: '07:53', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 200, date: today, name: 'Francis Flacke', checkIn: '07:49', checkOut: '17:12', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 201, date: '2026-10-23', name: 'Andree Cristofvao', checkIn: '08:12', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 202, date: '2026-10-21', name: 'Andree Cristofvao', checkIn: '07:51', checkOut: '17:11', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 203, date: '2026-10-19', name: 'Andree Cristofvao', checkIn: '07:58', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 205, date: '2026-10-23', name: 'Hillary Khan', checkIn: '07:47', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 206, date: '2026-10-21', name: 'Hillary Khan', checkIn: '08:08', checkOut: '17:04', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 207, date: '2026-10-19', name: 'Hillary Khan', checkIn: '07:55', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 208, date: today, name: 'Hillary Khan', checkIn: '07:52', checkOut: '17:13', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 209, date: '2026-10-23', name: 'Elmo Gother', checkIn: '08:01', checkOut: '17:07', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 210, date: '2026-10-21', name: 'Elmo Gother', checkIn: '07:49', checkOut: '17:10', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 211, date: '2026-10-19', name: 'Elmo Gother', checkIn: '07:57', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 212, date: today, name: 'Elmo Gother', checkIn: '08:14', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 213, date: '2026-10-23', name: 'Karie Burgne', checkIn: '07:54', checkOut: '17:06', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 214, date: '2026-10-21', name: 'Karie Burgne', checkIn: '08:16', checkOut: '17:09', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 215, date: '2026-10-19', name: 'Karie Burgne', checkIn: '07:50', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 217, date: '2026-10-23', name: 'Sibby Jackman', checkIn: '08:06', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 218, date: '2026-10-21', name: 'Sibby Jackman', checkIn: '07:53', checkOut: '17:02', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 219, date: '2026-10-19', name: 'Sibby Jackman', checkIn: '07:48', checkOut: '17:11', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 220, date: today, name: 'Sibby Jackman', checkIn: '08:10', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 221, date: '2026-10-23', name: 'Lucien Jowitt', checkIn: '07:55', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 222, date: '2026-10-21', name: 'Lucien Jowitt', checkIn: '08:03', checkOut: '17:12', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 223, date: '2026-10-19', name: 'Lucien Jowitt', checkIn: '07:51', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 224, date: today, name: 'Lucien Jowitt', checkIn: '07:57', checkOut: '17:07', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 225, date: '2026-10-23', name: 'Marsh Blanpein', checkIn: '08:11', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 226, date: '2026-10-21', name: 'Marsh Blanpein', checkIn: '07:48', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 227, date: '2026-10-19', name: 'Marsh Blanpein', checkIn: '07:59', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 229, date: '2026-10-23', name: 'Baryram Nussen', checkIn: '07:52', checkOut: '17:10', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 230, date: '2026-10-21', name: 'Baryram Nussen', checkIn: '08:14', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 231, date: '2026-10-19', name: 'Baryram Nussen', checkIn: '07:54', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 232, date: today, name: 'Baryram Nussen', checkIn: '07:50', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 233, date: '2026-10-23', name: 'Dianna Stuffins', checkIn: '08:05', checkOut: '17:04', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 234, date: '2026-10-21', name: 'Dianna Stuffins', checkIn: '07:57', checkOut: '17:11', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 235, date: '2026-10-19', name: 'Dianna Stuffins', checkIn: '07:49', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 236, date: today, name: 'Dianna Stuffins', checkIn: '08:09', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 237, date: '2026-10-23', name: 'Natalina Seeking', checkIn: '07:53', checkOut: '17:07', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 238, date: '2026-10-21', name: 'Natalina Seeking', checkIn: '08:02', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 239, date: '2026-10-19', name: 'Natalina Seeking', checkIn: '07:56', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 240, date: today, name: 'Natalina Seeking', checkIn: '07:48', checkOut: '17:12', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 241, date: '2026-10-23', name: 'Stavros Claridge', checkIn: '08:17', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 242, date: '2026-10-21', name: 'Stavros Claridge', checkIn: '07:51', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 243, date: '2026-10-19', name: 'Stavros Claridge', checkIn: '07:58', checkOut: '17:10', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 244, date: today, name: 'Stavros Claridge', checkIn: '08:06', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 245, date: '2026-10-23', name: 'Dawn Strange', checkIn: '07:49', checkOut: '17:05', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 246, date: '2026-10-21', name: 'Dawn Strange', checkIn: '08:10', checkOut: '17:09', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 247, date: '2026-10-19', name: 'Dawn Strange', checkIn: '07:55', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 248, date: today, name: 'Dawn Strange', checkIn: '07:52', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 249, date: '2026-10-23', name: 'Toiboid Bagnell', checkIn: '08:03', checkOut: '17:11', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 250, date: '2026-10-21', name: 'Toiboid Bagnell', checkIn: '07:50', checkOut: '17:03', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 251, date: '2026-10-19', name: 'Toiboid Bagnell', checkIn: '07:57', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 252, date: today, name: 'Toiboid Bagnell', checkIn: '08:12', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 253, date: '2026-10-23', name: 'Rowney Goodrich', checkIn: '07:54', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 254, date: '2026-10-21', name: 'Rowney Goodrich', checkIn: '08:07', checkOut: '17:10', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 255, date: '2026-10-19', name: 'Rowney Goodrich', checkIn: '07:48', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 256, date: today, name: 'Rowney Goodrich', checkIn: '07:59', checkOut: '17:07', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 257, date: '2026-10-23', name: 'Giacopo Whyffen', checkIn: '08:16', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 258, date: '2026-10-21', name: 'Giacopo Whyffen', checkIn: '07:52', checkOut: '17:12', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 259, date: '2026-10-19', name: 'Giacopo Whyffen', checkIn: '07:55', checkOut: '17:09', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 260, date: today, name: 'Giacopo Whyffen', checkIn: '08:04', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 261, date: '2026-10-23', name: 'Shaun Rotlauf', checkIn: '07:51', checkOut: '17:03', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 262, date: '2026-10-21', name: 'Shaun Rotlauf', checkIn: '08:09', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 263, date: '2026-10-19', name: 'Shaun Rotlauf', checkIn: '07:58', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 264, date: today, name: 'Shaun Rotlauf', checkIn: '07:48', checkOut: '17:11', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 265, date: '2026-10-23', name: 'Hermione Bloxam', checkIn: '08:05', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 266, date: '2026-10-21', name: 'Hermione Bloxam', checkIn: '07:53', checkOut: '17:02', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 267, date: '2026-10-19', name: 'Hermione Bloxam', checkIn: '07:49', checkOut: '17:13', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 268, date: today, name: 'Hermione Bloxam', checkIn: '08:11', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 269, date: '2026-10-23', name: 'Malena Prebble', checkIn: '07:56', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 270, date: '2026-10-21', name: 'Malena Prebble', checkIn: '08:14', checkOut: '17:09', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 271, date: '2026-10-19', name: 'Malena Prebble', checkIn: '07:52', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 272, date: today, name: 'Malena Prebble', checkIn: '07:50', checkOut: '17:07', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 273, date: '2026-10-23', name: 'Darrick Bolam', checkIn: '08:02', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 274, date: '2026-10-21', name: 'Darrick Bolam', checkIn: '07:47', checkOut: '17:12', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 275, date: '2026-10-19', name: 'Darrick Bolam', checkIn: '07:59', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 276, date: today, name: 'Darrick Bolam', checkIn: '08:08', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 277, date: '2026-10-23', name: 'Enrika Burker', checkIn: '07:50', checkOut: '17:06', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 278, date: '2026-10-21', name: 'Enrika Burker', checkIn: '08:06', checkOut: '17:10', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 279, date: '2026-10-19', name: 'Enrika Burker', checkIn: '07:55', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 281, date: '2026-10-23', name: 'Blondy MacGlory', checkIn: '08:13', checkOut: '17:04', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 282, date: '2026-10-21', name: 'Blondy MacGlory', checkIn: '07:54', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 283, date: '2026-10-19', name: 'Blondy MacGlory', checkIn: '07:51', checkOut: '17:11', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 285, date: '2026-10-23', name: 'Randee Damrell', checkIn: '07:57', checkOut: '17:05', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 286, date: '2026-10-21', name: 'Randee Damrell', checkIn: '08:15', checkOut: '17:07', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 287, date: '2026-10-19', name: 'Randee Damrell', checkIn: '07:49', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },
    { id: 288, date: today, name: 'Randee Damrell', checkIn: '07:52', checkOut: '17:13', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 289, date: '2026-10-23', name: 'Jaime Harrison', checkIn: '08:07', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 290, date: '2026-10-21', name: 'Jaime Harrison', checkIn: '07:50', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 291, date: '2026-10-19', name: 'Jaime Harrison', checkIn: '07:58', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 293, date: '2026-10-23', name: 'Nev Tapton', checkIn: '07:48', checkOut: '17:03', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 294, date: '2026-10-21', name: 'Nev Tapton', checkIn: '08:04', checkOut: '17:10', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 295, date: '2026-10-19', name: 'Nev Tapton', checkIn: '07:55', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 296, date: today, name: 'Nev Tapton', checkIn: '07:59', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 297, date: '2026-10-23', name: 'Sheeree Sunderland', checkIn: '08:12', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 298, date: '2026-10-21', name: 'Sheeree Sunderland', checkIn: '07:53', checkOut: '17:11', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 299, date: '2026-10-19', name: 'Sheeree Sunderland', checkIn: '07:47', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 301, date: '2026-10-23', name: 'Lora Winslade', checkIn: '07:51', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 302, date: '2026-10-21', name: 'Lora Winslade', checkIn: '08:16', checkOut: '17:09', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 303, date: '2026-10-19', name: 'Lora Winslade', checkIn: '07:56', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 305, date: '2026-10-23', name: 'Ches Scohier', checkIn: '08:05', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 306, date: '2026-10-21', name: 'Ches Scohier', checkIn: '07:52', checkOut: '17:03', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 307, date: '2026-10-19', name: 'Ches Scohier', checkIn: '07:58', checkOut: '17:10', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 308, date: today, name: 'Ches Scohier', checkIn: '08:14', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 309, date: '2026-10-23', name: 'Dorise Lomasny', checkIn: '07:49', checkOut: '17:08', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 310, date: '2026-10-21', name: 'Dorise Lomasny', checkIn: '08:07', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 311, date: '2026-10-19', name: 'Dorise Lomasny', checkIn: '07:54', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 313, date: '2026-10-23', name: 'Persis Ewings', checkIn: '08:10', checkOut: '17:04', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 314, date: '2026-10-21', name: 'Persis Ewings', checkIn: '07:48', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 315, date: '2026-10-19', name: 'Persis Ewings', checkIn: '07:55', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 317, date: '2026-10-23', name: 'Neill Erni', checkIn: '07:53', checkOut: '17:07', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 318, date: '2026-10-21', name: 'Neill Erni', checkIn: '08:12', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 319, date: '2026-10-19', name: 'Neill Erni', checkIn: '07:50', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 321, date: '2026-10-23', name: 'Norina Fleg', checkIn: '08:08', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 322, date: '2026-10-21', name: 'Norina Fleg', checkIn: '07:51', checkOut: '17:12', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 323, date: '2026-10-19', name: 'Norina Fleg', checkIn: '07:57', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 325, date: '2026-10-23', name: 'Gerrilee Paice', checkIn: '07:49', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 326, date: '2026-10-21', name: 'Gerrilee Paice', checkIn: '08:03', checkOut: '17:09', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 327, date: '2026-10-19', name: 'Gerrilee Paice', checkIn: '07:54', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 328, date: today, name: 'Gerrilee Paice', checkIn: '07:58', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 329, date: '2026-10-23', name: 'Kinnie Epple', checkIn: '08:15', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 330, date: '2026-10-21', name: 'Kinnie Epple', checkIn: '07:52', checkOut: '17:11', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 331, date: '2026-10-19', name: 'Kinnie Epple', checkIn: '07:47', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 333, date: '2026-10-23', name: 'Susannah Kenner', checkIn: '07:56', checkOut: '17:05', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 334, date: '2026-10-21', name: 'Susannah Kenner', checkIn: '08:11', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 335, date: '2026-10-19', name: 'Susannah Kenner', checkIn: '07:53', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 337, date: '2026-10-23', name: "Juieta De'Ath", checkIn: '08:04', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 338, date: '2026-10-21', name: "Juieta De'Ath", checkIn: '07:48', checkOut: '17:10', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 339, date: '2026-10-19', name: "Juieta De'Ath", checkIn: '07:59', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 340, date: today, name: "Juieta De'Ath", checkIn: '08:13', checkOut: '17:04', location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 341, date: '2026-10-23', name: 'Sumner Pretley', checkIn: '07:51', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 342, date: '2026-10-21', name: 'Sumner Pretley', checkIn: '08:07', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 343, date: '2026-10-19', name: 'Sumner Pretley', checkIn: '07:55', checkOut: '17:12', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 344, date: today, name: 'Sumner Pretley', checkIn: '07:49', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 345, date: '2026-10-23', name: 'Afton Jorioz', checkIn: '08:10', checkOut: '17:04', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 346, date: '2026-10-21', name: 'Afton Jorioz', checkIn: '07:54', checkOut: '17:08', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 347, date: '2026-10-19', name: 'Afton Jorioz', checkIn: '07:58', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 348, date: today, name: 'Afton Jorioz', checkIn: '08:05', checkOut: '17:11', location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 349, date: '2026-10-23', name: 'Angelika Brisard', checkIn: '07:50', checkOut: '17:07', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 350, date: '2026-10-21', name: 'Angelika Brisard', checkIn: '08:02', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 351, date: '2026-10-19', name: 'Angelika Brisard', checkIn: '07:47', checkOut: '17:09', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 352, date: today, name: 'Angelika Brisard', checkIn: '07:56', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 353, date: '2026-10-23', name: 'Fenelia Beeze', checkIn: '08:14', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 354, date: '2026-10-21', name: 'Fenelia Beeze', checkIn: '07:53', checkOut: '17:10', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 355, date: '2026-10-19', name: 'Fenelia Beeze', checkIn: '07:59', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 356, date: today, name: 'Fenelia Beeze', checkIn: '07:48', checkOut: '17:05', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 357, date: '2026-10-23', name: 'Rikki Cleen', checkIn: '07:52', checkOut: '17:08', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 358, date: '2026-10-21', name: 'Rikki Cleen', checkIn: '08:06', checkOut: '17:04', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 359, date: '2026-10-19', name: 'Rikki Cleen', checkIn: '07:55', checkOut: '17:11', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 360, date: today, name: 'Rikki Cleen', checkIn: '08:09', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 361, date: '2026-10-23', name: 'Hillard Clowney', checkIn: '07:49', checkOut: '17:03', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 362, date: '2026-10-21', name: 'Hillard Clowney', checkIn: '08:12', checkOut: '17:09', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 363, date: '2026-10-19', name: 'Hillard Clowney', checkIn: '07:57', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 364, date: today, name: 'Hillard Clowney', checkIn: '07:51', checkOut: '17:06', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 365, date: '2026-10-23', name: 'Godfree Farge', checkIn: '08:08', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 366, date: '2026-10-21', name: 'Godfree Farge', checkIn: '07:54', checkOut: '17:12', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 367, date: '2026-10-19', name: 'Godfree Farge', checkIn: '07:48', checkOut: '17:08', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 368, date: today, name: 'Godfree Farge', checkIn: '08:03', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 369, date: '2026-10-23', name: 'Olly Give', checkIn: '07:56', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 370, date: '2026-10-21', name: 'Olly Give', checkIn: '08:15', checkOut: '17:10', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 371, date: '2026-10-19', name: 'Olly Give', checkIn: '07:52', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 372, date: today, name: 'Olly Give', checkIn: '07:59', checkOut: '17:07', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 373, date: '2026-10-23', name: 'Marguerite Seegar', checkIn: '08:11', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 374, date: '2026-10-21', name: 'Marguerite Seegar', checkIn: '07:50', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 375, date: '2026-10-19', name: 'Marguerite Seegar', checkIn: '07:55', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 377, date: '2026-10-23', name: 'Lane Ladlow', checkIn: '07:48', checkOut: '17:08', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 378, date: '2026-10-21', name: 'Lane Ladlow', checkIn: '08:04', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 379, date: '2026-10-19', name: 'Lane Ladlow', checkIn: '07:57', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 380, date: today, name: 'Lane Ladlow', checkIn: '07:53', checkOut: '17:11', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 381, date: '2026-10-23', name: 'Zora Gircke', checkIn: '08:09', checkOut: '17:04', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 382, date: '2026-10-21', name: 'Zora Gircke', checkIn: '07:51', checkOut: '17:10', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 383, date: '2026-10-19', name: 'Zora Gircke', checkIn: '07:49', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 384, date: today, name: 'Zora Gircke', checkIn: '08:13', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 385, date: '2026-10-23', name: 'Meg Paddison', checkIn: '07:55', checkOut: '17:07', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 386, date: '2026-10-21', name: 'Meg Paddison', checkIn: '08:02', checkOut: '17:03', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 387, date: '2026-10-19', name: 'Meg Paddison', checkIn: '07:58', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },

    { id: 389, date: '2026-10-23', name: 'Korey Gabitis', checkIn: '08:14', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 390, date: '2026-10-21', name: 'Korey Gabitis', checkIn: '07:52', checkOut: '17:09', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 391, date: '2026-10-19', name: 'Korey Gabitis', checkIn: '07:47', checkOut: '17:06', location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 392, date: today, name: 'Korey Gabitis', checkIn: '08:07', checkOut: null, location: 'Jakarta Selatan (WFH)', status: 'Terlambat' },

    { id: 393, date: '2026-10-23', name: 'Melanie Bratton', checkIn: '07:59', checkOut: '17:04', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 394, date: '2026-10-21', name: 'Melanie Bratton', checkIn: '08:10', checkOut: '17:11', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 395, date: '2026-10-19', name: 'Melanie Bratton', checkIn: '07:54', checkOut: null, location: 'Kantor Pusat (WFO)', status: 'Tepat Waktu' },
    { id: 396, date: today, name: 'Melanie Bratton', checkIn: '07:48', checkOut: '17:08', location: 'Jakarta Selatan (WFH)', status: 'Tepat Waktu' },

    { id: 397, date: '2026-10-23', name: 'Candie Prestland', checkIn: '08:15', checkOut: '17:05', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
    { id: 398, date: '2026-10-21', name: 'Candie Prestland', checkIn: '07:52', checkOut: '17:03', location: 'Tangerang (WFH)', status: 'Tepat Waktu' },
    { id: 399, date: '2026-10-19', name: 'Candie Prestland', checkIn: '08:21', checkOut: '17:10', location: 'Kantor Pusat (WFO)', status: 'Terlambat' },
])

export const defaultLeaveRequests: LeaveRequest[] = [
    {
        id: 1,
        name: 'Giacobo Soda',
        position: 'Software Engineer',
        department: 'IT',
        type: 'Cuti Tahunan',
        dateRange: '10 Aug 2026 - 12 Aug 2026',
        status: 'Disetujui',
    },
    {
        id: 2,
        name: 'Giacobo Soda',
        position: 'Software Engineer',
        department: 'IT',
        type: 'Cuti Sakit',
        dateRange: '21 Sep 2026',
        status: 'Disetujui',
    },
    {
        id: 3,
        name: 'Venus Ramme',
        position: 'UI/UX Designer',
        department: 'Product',
        type: 'Cuti Pribadi',
        dateRange: '26 Oct 2026 - 27 Oct 2026',
        status: 'Menunggu',
    },
    {
        id: 4,
        name: 'Venus Ramme',
        position: 'UI/UX Designer',
        department: 'Product',
        type: 'Cuti Tahunan',
        dateRange: '02 Sep 2026 - 04 Sep 2026',
        status: 'Ditolak',
        rejectReason: 'Jadwal cuti bertepatan dengan periode peluncuran produk.',
    },
    {
        id: 5,
        name: "Rowe O'Hogertie",
        position: 'Backend Developer',
        department: 'IT',
        type: 'Cuti Tahunan',
        dateRange: '22 Jun 2026 - 24 Jun 2026',
        status: 'Disetujui',
    },
    {
        id: 6,
        name: "Rowe O'Hogertie",
        position: 'Backend Developer',
        department: 'IT',
        type: 'Cuti Pribadi',
        dateRange: '28 Oct 2026',
        status: 'Menunggu',
    },
    {
        id: 7,
        name: 'Marietta Renouf',
        position: 'HR Specialist',
        department: 'Human Resources',
        type: 'Cuti Sakit',
        dateRange: '03 Jul 2026 - 04 Jul 2026',
        status: 'Disetujui',
    },
    {
        id: 8,
        name: 'Marietta Renouf',
        position: 'HR Specialist',
        department: 'Human Resources',
        type: 'Cuti Tahunan',
        dateRange: '05 Oct 2026 - 07 Oct 2026',
        status: 'Menunggu',
    },
    {
        id: 9,
        name: 'Lilas Nestoruk',
        position: 'Marketing Specialist',
        department: 'Marketing',
        type: 'Cuti Tahunan',
        dateRange: '08 Jun 2026 - 10 Jun 2026',
        status: 'Disetujui',
    },
    {
        id: 10,
        name: 'Lilas Nestoruk',
        position: 'Marketing Specialist',
        department: 'Marketing',
        type: 'Cuti Darurat',
        dateRange: '28 Aug 2026',
        status: 'Disetujui',
    },
    {
        id: 11,
        name: 'Reed Kirtland',
        position: 'Finance Staff',
        department: 'Finance',
        type: 'Cuti Pribadi',
        dateRange: '21 Jul 2026',
        status: 'Ditolak',
        rejectReason: 'Permohonan belum dapat disetujui karena kebutuhan operasional tim.',
    },
    {
        id: 12,
        name: 'Reed Kirtland',
        position: 'Finance Staff',
        department: 'Finance',
        type: 'Cuti Tahunan',
        dateRange: '14 Sep 2026 - 16 Sep 2026',
        status: 'Disetujui',
    },
    {
        id: 13,
        name: 'Augustine Driscoll',
        position: 'QA Engineer',
        department: 'IT',
        type: 'Cuti Sakit',
        dateRange: '17 Jun 2026 - 18 Jun 2026',
        status: 'Disetujui',
    },
    {
        id: 14,
        name: 'Augustine Driscoll',
        position: 'QA Engineer',
        department: 'IT',
        type: 'Cuti Tahunan',
        dateRange: '02 Nov 2026 - 04 Nov 2026',
        status: 'Menunggu',
    },
    {
        id: 15,
        name: 'Tomlin Blofield',
        position: 'Content Specialist',
        department: 'Marketing',
        type: 'Cuti Tahunan',
        dateRange: '27 Jul 2026 - 29 Jul 2026',
        status: 'Disetujui',
    },
    {
        id: 16,
        name: 'Tomlin Blofield',
        position: 'Content Specialist',
        department: 'Marketing',
        type: 'Cuti Pribadi',
        dateRange: '09 Sep 2026',
        status: 'Ditolak',
        rejectReason: 'Kuota cuti tim untuk tanggal tersebut sudah terpenuhi.',
    },
    {
        id: 17,
        name: 'Maxim Bexley',
        position: 'Product Manager',
        department: 'Product',
        type: 'Cuti Tahunan',
        dateRange: '24 Aug 2026 - 26 Aug 2026',
        status: 'Disetujui',
    },
    {
        id: 18,
        name: 'Maxim Bexley',
        position: 'Product Manager',
        department: 'Product',
        type: 'Cuti Sakit',
        dateRange: '30 Sep 2026',
        status: 'Menunggu',
    },
    {
        id: 19,
        name: 'Aubrey Nuttall',
        position: 'Accounting Staff',
        department: 'Finance',
        type: 'Cuti Pribadi',
        dateRange: '29 Jun 2026',
        status: 'Disetujui',
    },
    {
        id: 20,
        name: 'Aubrey Nuttall',
        position: 'Accounting Staff',
        department: 'Finance',
        type: 'Cuti Tahunan',
        dateRange: '12 Oct 2026 - 14 Oct 2026',
        status: 'Ditolak',
        rejectReason: 'Terdapat proses tutup buku yang membutuhkan kehadiran karyawan.',
    },
]

const savedEmployees = localStorage.getItem('nexus_employees')
export const Employees = ref<Employee[]>(savedEmployees ? JSON.parse(savedEmployees) : defaultEmployees)

const savedAttendanceLogs = localStorage.getItem('nexus_attendance') || localStorage.getItem('nexus_attendanceLogs')
export const AttendanceLogs = ref<AttendanceLog[]>(savedAttendanceLogs ? JSON.parse(savedAttendanceLogs) : defaultAttendanceLogs)

const savedLeaveRequests = localStorage.getItem('nexus_leaves') || localStorage.getItem('nexus_leaveRequests')
export const leaveRequests = ref<LeaveRequest[]>(savedLeaveRequests ? JSON.parse(savedLeaveRequests) : defaultLeaveRequests)

const savedPayrollRecords = localStorage.getItem('nexus_payroll')
export const PayrollRecords = ref<Record<number, EmployeePayroll>>(savedPayrollRecords ? JSON.parse(savedPayrollRecords) : {})

export const getEmployeePayroll = (emp: Employee): EmployeePayroll => {
    const existing = PayrollRecords.value[emp.id]
    if (existing) return existing

    const roleText = emp.position.toLowerCase()
    let baseSalary = 8500000
    if (roleText.includes('vp') || roleText.includes('chief') || roleText.includes('general manager')) {
        baseSalary = 24000000
    } else if (roleText.includes('manager') || roleText.includes('architect')) {
        baseSalary = 16500000
    } else if (roleText.includes('senior') || roleText.includes('analyst') || roleText.includes('engineer')) {
        baseSalary = 12500000
    }

    const transportAllowance = 750000
    const mealAllowance = 600000
    const bpjsDeduction = Math.round(baseSalary * 0.03)
    const taxDeduction = Math.round(baseSalary * 0.05)
    const totalAllowance = transportAllowance + mealAllowance
    const totalDeduction = bpjsDeduction + taxDeduction
    const netBase = baseSalary + totalAllowance - totalDeduction

    const banks = ['BCA', 'Mandiri', 'BNI', 'BRI']
    const bankName = banks[emp.id % banks.length] || 'BCA'
    const bankAccount = `${1040 + (emp.id * 37) % 8900}-${String(100000 + emp.id * 7919).slice(0, 6)}`

    const initialBonus = 2500000
    const created: EmployeePayroll = {
        employeeId: emp.id,
        baseSalary,
        transportAllowance,
        mealAllowance,
        bpjsDeduction,
        taxDeduction,
        bankName,
        bankAccount,
        bonuses: [
            {
                id: emp.id * 100 + 1,
                title: 'Bonus Kinerja Q3',
                amount: initialBonus,
                date: '2026-10-25',
                status: 'Dibayarkan',
            },
        ],
        payslips: [
            {
                id: emp.id * 1000 + 3,
                period: 'November 2026',
                baseSalary,
                totalAllowance,
                totalBonus: 0,
                totalDeduction,
                netSalary: netBase,
                status: 'Lunas',
                paidAt: '25 Nov 2026',
            },
            {
                id: emp.id * 1000 + 2,
                period: 'Oktober 2026',
                baseSalary,
                totalAllowance,
                totalBonus: initialBonus,
                totalDeduction,
                netSalary: netBase + initialBonus,
                status: 'Lunas',
                paidAt: '25 Okt 2026',
            },
            {
                id: emp.id * 1000 + 1,
                period: 'September 2026',
                baseSalary,
                totalAllowance,
                totalBonus: 0,
                totalDeduction,
                netSalary: netBase,
                status: 'Lunas',
                paidAt: '25 Sep 2026',
            },
        ],
    }

    PayrollRecords.value[emp.id] = created
    return created
}

watch(Employees, (newVal) => {
    localStorage.setItem('nexus_employees', JSON.stringify(newVal))
}, { deep: true })

watch(AttendanceLogs, (newVal) => {
    localStorage.setItem('nexus_attendance', JSON.stringify(newVal))
}, { deep: true })

watch(leaveRequests, (newVal) => {
    localStorage.setItem('nexus_leaves', JSON.stringify(newVal))
}, { deep: true })

watch(PayrollRecords, (newVal) => {
    localStorage.setItem('nexus_payroll', JSON.stringify(newVal))
}, { deep: true })