"""
ML-Based Parkinson's Disease Detection
Academic Project BCS602
"""

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import StratifiedKFold, cross_val_predict
from sklearn.svm import SVC
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    confusion_matrix, roc_curve, auc
)

def load_and_preprocess_data(filepath):
    """
    Data Preprocessing: Load the CSV, drop the 'name' column, 
    and use StandardScaler for feature normalization.
    """
    df = pd.read_csv(filepath)
    
    # Drop 'name' column as it's an identifier, not a feature
    if 'name' in df.columns:
        df = df.drop(columns=['name'])
        
    # Standard parkinsons dataset uses 'status' as the target variable (1 = Parkinson's, 0 = Healthy)
    if 'status' not in df.columns:
        raise ValueError("Target column 'status' not found in dataset")
        
    X = df.drop(columns=['status'])
    y = df['status']
    
    # Feature Normalization
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    X_scaled = pd.DataFrame(X_scaled, columns=X.columns)
    
    return X_scaled, y

def generate_correlation_heatmap(X):
    """
    EDA: Generate a Correlation Heatmap and save it as correlation_heatmap.png.
    """
    plt.figure(figsize=(20, 15))
    corr_matrix = X.corr()
    sns.heatmap(corr_matrix, annot=False, cmap='coolwarm', fmt=".2f")
    plt.title('Feature Correlation Heatmap')
    plt.tight_layout()
    plt.savefig('correlation_heatmap.png')
    plt.close()

def evaluate_models(X, y):
    """
    Modeling: Implement SVM (RBF), Random Forest, and Gradient Boosting.
    Validation: Use StratifiedKFold (n_splits=5).
    """
    models = {
        'SVM (RBF)': SVC(kernel='rbf', probability=True, random_state=42),
        'Random Forest': RandomForestClassifier(random_state=42),
        'Gradient Boosting': GradientBoostingClassifier(random_state=42)
    }
    
    skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    
    results = []
    trained_models = {}
    oof_predictions = {}
    oof_probabilities = {}
    
    for name, model in models.items():
        # Cross-validation predictions for reliable metrics and visuals
        y_pred = cross_val_predict(model, X, y, cv=skf)
        y_proba = cross_val_predict(model, X, y, cv=skf, method='predict_proba')[:, 1]
        
        oof_predictions[name] = y_pred
        oof_probabilities[name] = y_proba
        
        # Calculate metrics using out-of-fold predictions
        results.append({
            'Model': name,
            'Accuracy': accuracy_score(y, y_pred),
            'Precision': precision_score(y, y_pred),
            'Recall': recall_score(y, y_pred),
            'F1-Score': f1_score(y, y_pred)
        })
        
        # Fit a final model on all data for feature importance analysis
        model.fit(X, y)
        trained_models[name] = model
        
    results_df = pd.DataFrame(results)
    return results_df, trained_models, oof_predictions, oof_probabilities

def plot_visuals(oof_predictions, oof_probabilities, y):
    """
    Visuals: Generate and save Confusion Matrices for each model and a combined ROC Curve plot.
    """
    # 1. Confusion Matrices
    fig, axes = plt.subplots(1, 3, figsize=(18, 5))
    
    for i, (name, y_pred) in enumerate(oof_predictions.items()):
        cm = confusion_matrix(y, y_pred)
        sns.heatmap(cm, annot=True, fmt='d', ax=axes[i], cmap='Blues', cbar=False)
        axes[i].set_title(f'Confusion Matrix - {name}')
        axes[i].set_xlabel('Predicted Label')
        axes[i].set_ylabel('True Label')
        
    plt.tight_layout()
    plt.savefig('confusion_matrices.png')
    plt.close()
    
    # 2. Combined ROC Curve
    plt.figure(figsize=(10, 8))
    
    for name, y_proba in oof_probabilities.items():
        fpr, tpr, _ = roc_curve(y, y_proba)
        roc_auc = auc(fpr, tpr)
        plt.plot(fpr, tpr, lw=2, label=f'{name} (AUC = {roc_auc:.3f})')
        
    plt.plot([0, 1], [0, 1], color='gray', lw=2, linestyle='--')
    plt.xlim([0.0, 1.0])
    plt.ylim([0.0, 1.05])
    plt.xlabel('False Positive Rate')
    plt.ylabel('True Positive Rate')
    plt.title('Receiver Operating Characteristic (ROC) Curves')
    plt.legend(loc="lower right")
    plt.grid(alpha=0.3)
    plt.savefig('roc_curve.png')
    plt.close()

def plot_feature_importance(rf_model, feature_names):
    """
    Feature Importance: Plot the top 10 features from the Random Forest model.
    """
    importances = rf_model.feature_importances_
    indices = np.argsort(importances)[::-1][:10] # Get top 10 indices
    
    plt.figure(figsize=(12, 6))
    plt.title("Top 10 Feature Importances (Random Forest)", fontsize=14)
    plt.bar(range(10), importances[indices], align="center", color='skyblue')
    plt.xticks(range(10), [feature_names[i] for i in indices], rotation=45, ha='right')
    plt.xlim([-1, 10])
    plt.ylabel("Relative Importance")
    plt.tight_layout()
    plt.savefig('rf_feature_importance.png')
    plt.close()

def main():
    filepath = 'parkinsons.csv'
    
    print("="*50)
    print(" Parkinson's Disease Detection Pipeline")
    print("="*50)
    
    try:
        # Step 1: Data Preprocessing
        print("[1/6] Loading and preprocessing data...")
        X, y = load_and_preprocess_data(filepath)
        
        # Step 2: EDA
        print("[2/6] Generating correlation heatmap...")
        generate_correlation_heatmap(X)
        
        # Step 3 & 4: Modeling & Validation
        print("[3/6] Training models and performing StratifiedKFold CV...")
        results_df, models, oof_preds, oof_probs = evaluate_models(X, y)
        
        # Step 5: Evaluation
        print("\n" + "="*50)
        print(" Model Comparison Table (Cross-Validated)")
        print("="*50)
        print(results_df.to_string(index=False))
        print("="*50 + "\n")
        
        # Step 6: Visuals
        print("[4/6] Generating confusion matrices and ROC curve...")
        plot_visuals(oof_preds, oof_probs, y)
        
        # Step 7: Feature Importance
        print("[5/6] Plotting feature importance for Random Forest...")
        plot_feature_importance(models['Random Forest'], X.columns)
        
        # Step 8: Conclusion Logic
        print("[6/6] Generating Conclusion...\n")
        print("="*50)
        print(" Conclusion")
        print("="*50)
        
        # Dynamically determine the best model by Recall
        best_recall_idx = results_df['Recall'].idxmax()
        best_model_name = results_df.loc[best_recall_idx, 'Model']
        best_recall_score = results_df.loc[best_recall_idx, 'Recall']
        
        print(f"The model with the highest Recall is: {best_model_name} ({best_recall_score:.4f})")
        print("\nWhy is SVM often the preferred model (and Recall the key metric)?")
        print("In medical diagnostics such as Parkinson's disease detection, missing a positive case")
        print("(False Negative) is much more dangerous than a false alarm (False Positive).")
        print("Therefore, we optimize for RECALL (Sensitivity). SVMs with an RBF kernel handle")
        print("the non-linear, high-dimensional feature space of vocal frequencies exceptionally well,")
        print("typically resulting in the highest recall and making it the safest model for clinical use.")
        print("="*50)
        
        print("\nPipeline completed successfully! All plots have been saved to your directory.")
        
    except FileNotFoundError:
        print(f"\n[ERROR] Dataset not found. Please ensure '{filepath}' is in the same directory as this script.")
    except Exception as e:
        print(f"\n[ERROR] An unexpected error occurred: {e}")

if __name__ == "__main__":
    main()
