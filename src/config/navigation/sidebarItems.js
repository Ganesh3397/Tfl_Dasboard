import ExecutiveIcon from '../../assets/Images/Bar chart in minimalist frame.png';
import BanlIcon from '../../assets/Images/BANL_Swich.png';
import IMPSIcon from '../../assets/Images/IMPS_Switch.png';
import UPIIcon from '../../assets/Images/UPI_Switch.png';
import NPCIIcon from '../../assets/Images/NPCL_Link.png';
import FailureAnalysisIcon from '../../assets/Images/Failure_Analysis.png';
import BankViewIcon from '../../assets/Images/BANK_View.png';
import TransactionTraceIcon from '../../assets/Images/Transaction_Trace.png';

import LiveLogFeedIcon from '../../assets/Images/Live_Log_Feed.png';
import ComplianceAuditIcon from '../../assets/Images/Compliance_Audit.png';

export const sidebarNavItems = [
  { id: 'overview', label: 'Executive Summary', iconUrl: ExecutiveIcon },
  { id: 'banl', label: 'BANL Switch', iconUrl: BanlIcon, isLargeIcon: true },
  { id: 'imps', label: 'IMPS Switch', iconUrl: IMPSIcon, isLargeIcon: true },
  { id: 'upi', label: 'UPI Switch', iconUrl: UPIIcon },
  { id: 'npci-link', label: 'NPCI Link', iconUrl: NPCIIcon },
  { id: 'errors', label: 'Failure Analysis', iconUrl: FailureAnalysisIcon, isLargeIcon: true},
  { id: 'banks', label: 'Bank View', iconUrl: BankViewIcon,isLargeIcon: true },
  { id: 'trace', label: 'Transaction Trace', iconUrl: TransactionTraceIcon,isLargeIcon: true },
    { id: 'logs', label: 'Live Log Feed', iconUrl:LiveLogFeedIcon,isLargeIcon: true  },
  { id: 'audit', label: 'Compliance & Audit', iconUrl:ComplianceAuditIcon,isLargeIcon: true },
];

export default sidebarNavItems;
