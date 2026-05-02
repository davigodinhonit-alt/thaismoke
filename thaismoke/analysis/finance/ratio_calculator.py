def calculate_financial_ratios(revenue, costs, assets, liabilities):
    """
    Calculates key financial ratios for business health.
    """
    ratios = {
        'gross_margin': (revenue - costs) / revenue if revenue > 0 else 0,
        'current_ratio': assets / liabilities if liabilities > 0 else 0,
        'roi': (revenue - costs) / costs if costs > 0 else 0
    }
    return ratios

if __name__ == "__main__":
    example = calculate_financial_ratios(150000, 80000, 200000, 50000)
    print(f"Financial Ratios: {example}")
