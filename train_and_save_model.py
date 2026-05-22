import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
import joblib

def main():
    print("Loading dataset...")
    df = pd.read_csv("parkinsons.csv")
    
    # Top 5 most important features based on Random Forest feature importance
    top_features = ['PPE', 'spread1', 'MDVP:Fo(Hz)', 'spread2', 'MDVP:Flo(Hz)']
    
    X = df[top_features]
    y = df['status']
    
    # Feature Scaling
    print("Scaling top 5 features...")
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    # Model Training
    print("Training SVM model with RBF kernel...")
    model = SVC(kernel='rbf', probability=True, random_state=42)
    model.fit(X_scaled, y)
    
    # Exporting artifacts
    print("Saving simplified model and scaler...")
    joblib.dump(model, "svm_model.pkl")
    joblib.dump(scaler, "scaler.pkl")
    
    print("Successfully exported simplified 'svm_model.pkl' and 'scaler.pkl'.")

if __name__ == "__main__":
    main()
