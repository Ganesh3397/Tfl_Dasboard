# TFL Monitoring Dashboard - Backend Integration Guide

## 🚀 Backend Stack Integration

Your TFL Monitoring Dashboard is now fully integrated with enterprise-grade monitoring tools:

### **📊 Prometheus - Metrics Collection**
- **Purpose**: Real-time metrics collection and storage
- **Port**: 9090
- **Key Metrics**:
  - `tfl_transactions_total` - Total transaction count
  - `tfl_transactions_success_total` - Successful transactions
  - `tfl_transactions_error_total` - Failed transactions
  - `tfl_transaction_duration_seconds` - Transaction latency
  - `tfl_npci_connection_status` - NPCI connectivity status

### **📈 Grafana - Visualization**
- **Purpose**: Advanced visualizations and dashboards
- **Port**: 3000
- **Features**:
  - Embedded dashboards in React app
  - Time range controls
  - Real-time refresh intervals
  - Multiple dashboard views (Overview, BANL, IMPS, UPI, NPCI, Errors)

### **🔍 ELK Stack - Log Management**
- **Elasticsearch**: Log storage and indexing
- **Logstash**: Log processing and transformation
- **Kibana**: Log visualization and analysis
- **Port**: 9200 (Elasticsearch)
- **Log Fields**:
  - `@timestamp` - Log timestamp
  - `message` - Log message
  - `level` - Log level (INFO, WARN, ERROR)
  - `switch` - Transaction type (BANL, IMPS, UPI)
  - `rrn` - Reference number
  - `txn_id` - Transaction ID
  - `source` - Source bank/account details

## 🛠️ Setup Instructions

### **1. Environment Configuration**
```bash
# Copy environment template
cp .env.example .env

# Edit with your actual endpoints
VITE_PROMETHEUS_URL=http://your-prometheus-server:9090
VITE_GRAFANA_URL=http://your-grafana-server:3000
VITE_ELK_URL=http://your-elasticsearch-server:9200
VITE_API_BASE_URL=http://your-api-gateway:8080/api
VITE_WS_URL=ws://your-websocket-server:8080/ws
```

### **2. Prometheus Configuration**
Add these metrics to your Prometheus configuration:

```yaml
# prometheus.yml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'tfl-monitoring'
    static_configs:
      - targets: ['localhost:8080']
    metrics_path: '/metrics'
    scrape_interval: 5s
```

### **3. Grafana Dashboard Setup**
1. Import the provided dashboard JSON files
2. Configure data source pointing to Prometheus
3. Set up API tokens for dashboard access

### **4. ELK Stack Setup**
Configure Logstash pipeline for TFL logs:

```ruby
# logstash.conf
input {
  beats {
    port => 5044
  }
}

filter {
  if [fields][service] == "tfl-monitoring" {
    json {
      source => "message"
    }
    
    date {
      match => [ "@timestamp", "ISO8601" ]
    }
  }
}

output {
  elasticsearch {
    hosts => ["localhost:9200"]
    index => "tfl-logs-%{+YYYY.MM.dd}"
  }
}
```

## 🔄 Real-Time Features

### **WebSocket Integration**
- Automatic reconnection with exponential backoff
- Event-driven updates for KPIs and transactions
- Subscription-based message handling

### **Live Data Updates**
- **KPIs**: Every 5 seconds
- **Transactions**: Every 1 second
- **Flow Matrix**: Every 10 seconds

## 📡 API Endpoints

### **Prometheus Queries**
```javascript
// Current KPIs
GET /api/v1/query?query=sum(tfl_transactions_total)

// Time range data
GET /api/v1/query_range?query=rate(tfl_transactions_total[5m])&start=...&end=...
```

### **ELK Search**
```javascript
// Search logs
POST /tfl-logs/_search
{
  "query": {
    "bool": {
      "must": [{"range": {"@timestamp": {"gte": "now-1h"}}}],
      "should": [{"wildcard": {"message": "*search*"}}]
    }
  }
}
```

## 🔧 Development Mode

### **Mock Data Fallback**
The application automatically falls back to mock data when:
- Prometheus is unavailable
- ELK Stack is not accessible
- WebSocket connection fails

### **Error Handling**
- Graceful degradation with user notifications
- Automatic retry mechanisms
- Service health monitoring

## 🚀 Production Deployment

### **Environment Variables**
```bash
# Production
VITE_PROMETHEUS_URL=https://prometheus.company.com
VITE_GRAFANA_URL=https://grafana.company.com
VITE_ELK_URL=https://elasticsearch.company.com
VITE_API_BASE_URL=https://api.company.com/api
VITE_WS_URL=wss://ws.company.com/ws
VITE_DEV_MODE=false
```

### **Security Considerations**
- Use HTTPS for all endpoints
- Implement proper authentication tokens
- Configure CORS policies
- Set up API rate limiting

## 📊 Monitoring Features

### **Dashboard Components**
1. **Executive Summary** - High-level KPIs
2. **Transaction Flow** - Multi-stage monitoring
3. **Real-Time Stream** - Live transaction feed
4. **SLA Heatmap** - Performance visualization
5. **Failure Intelligence** - Error analysis
6. **NPCI Connectivity** - Link health monitoring
7. **Bank Tenant View** - Multi-bank support
8. **Transaction Trace** - End-to-end tracking
9. **Audit Compliance** - Regulatory controls
10. **Grafana Analytics** - Advanced visualizations

### **Alert System**
- Real-time alert notifications
- Severity-based categorization
- Alert history and resolution tracking

## 🎯 Next Steps

1. **Set up your backend services** (Prometheus, Grafana, ELK)
2. **Configure environment variables** with your endpoints
3. **Import Grafana dashboards** for visualization
4. **Test the integration** with real data
5. **Monitor system health** using built-in health checks

## 📞 Support

For integration issues:
1. Check environment variables
2. Verify service connectivity
3. Review browser console for errors
4. Test individual service endpoints
5. Check network/firewall configurations

Your TFL Monitoring Dashboard is now enterprise-ready with full backend integration! 🎉
