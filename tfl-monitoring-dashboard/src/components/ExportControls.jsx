import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Table, FileSpreadsheet } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { exportToCSV, exportToExcel, exportToPDF, exportKPIData } from '../utils/exportUtils';

const ExportButton = ({ format, onClick, icon: Icon, label }) => (
  <motion.button
    onClick={onClick}
    className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    <Icon className="w-4 h-4" />
    <span>{label}</span>
  </motion.button>
);

const ExportControls = () => {
  const { liveFeed, kpis } = useDashboard();
  
  const handleExport = (format) => {
    const timestamp = new Date().toISOString().split('T')[0];
    
    switch (format) {
      case 'csv':
        exportToCSV(liveFeed.slice(0, 1000), `tfl_transactions_${timestamp}`);
        break;
      case 'excel':
        exportToExcel(liveFeed.slice(0, 1000), `tfl_transactions_${timestamp}`);
        break;
      case 'pdf':
        exportToPDF(liveFeed.slice(0, 100), `tfl_transactions_${timestamp}`);
        break;
      case 'kpi':
        exportKPIData(kpis, `tfl_kpi_${timestamp}`);
        break;
      default:
        break;
    }
  };

  return (
    <motion.div 
      className="w-full bg-white rounded-lg shadow-sm border border-gray-200 p-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-gray-900">Export Data</h3>
        <div className="text-sm text-gray-500">
          {liveFeed.length} records available
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <ExportButton
          format="csv"
          onClick={() => handleExport('csv')}
          icon={Table}
          label="Export CSV"
        />
        <ExportButton
          format="excel"
          onClick={() => handleExport('excel')}
          icon={FileSpreadsheet}
          label="Export Excel"
        />
        <ExportButton
          format="pdf"
          onClick={() => handleExport('pdf')}
          icon={FileText}
          label="Export PDF"
        />
        <ExportButton
          format="kpi"
          onClick={() => handleExport('kpi')}
          icon={Download}
          label="Export KPI"
        />
      </div>
      
      <div className="mt-4 text-xs text-gray-500">
        <p>• CSV/Excel: Up to 1,000 recent transactions</p>
        <p>• PDF: Up to 100 recent transactions (formatted report)</p>
        <p>• KPI: Current dashboard metrics summary</p>
      </div>
    </motion.div>
  );
};

export default ExportControls;
