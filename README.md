# FinRisk AI – Working

🔹 How FinRisk AI Works

FinRisk AI is a Machine Learning–driven financial risk analysis system that processes user financial data from the website and generates intelligent predictions.

1️⃣ Data Collection

The website collects user financial information such as:
Income & Expenses
Savings & Investments
Credit Utilization
Loan Details
Payment History
Transaction Records
This data is stored in the database and passed to ML models.

2️⃣ Data Processing

Before prediction:
Missing values are handled
Categorical features are encoded
Numerical features are scaled (if required)
Derived metrics like Debt-to-Income ratio and EMI ratio are calculated
The processed data is then sent to trained models.

3️⃣ Machine Learning Modules

🔹 Credit Score Prediction (Regression)
Predicts credit score (300–900) using financial behavior metrics.

🔹 Loan Default Prediction (Classification)
Predicts probability of loan default and outputs risk percentage.

🔹 Risk Segmentation (Clustering)
Groups users into:
Low Risk
Moderate Risk
High Risk
Financially Unstable

🔹 Anomaly Detection
Detects abnormal transaction behavior using Isolation Forest.

🔹 Financial Forecasting
Predicts next month’s:
Income
Expenses
Savings

4️⃣ Model Selection

Multiple models are trained and compared in Jupyter Notebook.
The best-performing model (based on evaluation metrics) is saved as .pkl and integrated into the backend.

5️⃣ Output

The system displays:
Credit Score
Default Probability (%)
Risk Category
Anomaly Alerts
Future Financial Predictions
All results are shown on the user dashboard in real-time.