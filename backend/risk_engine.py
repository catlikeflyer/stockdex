import numpy as np
from scipy import stats

def calculate_sharpe_ratio(returns, risk_free_rate=0.04, trading_days=252):
    """
    Calculates the annualized Sharpe Ratio for a series of daily returns.

    Args:
        returns (list or np.array): A series of historical daily returns.
        risk_free_rate (float): Annual risk-free rate (default 0.04 = 4%).
        trading_days (int): Number of trading days per year (default 252).

    Returns:
        float or None: Annualized Sharpe Ratio rounded to 4 decimals,
            or None if there is insufficient or degenerate data.
    """
    if returns is None:
        return None

    arr = np.asarray(returns, dtype=float)
    arr = arr[np.isfinite(arr)]

    if len(arr) < 2:
        return None

    daily_rf = risk_free_rate / trading_days
    excess_returns = arr - daily_rf
    std_dev = float(np.std(excess_returns, ddof=1))

    if std_dev == 0 or not np.isfinite(std_dev):
        return None

    sharpe = (float(np.mean(excess_returns)) / std_dev) * np.sqrt(trading_days)
    if not np.isfinite(sharpe):
        return None

    return round(float(sharpe), 4)


def calculate_var_cvar(returns, confidence_level=0.95, risk_free_rate=0.04):
    """
    Calculates Parametric Value at Risk (VaR), Conditional Value at Risk (CVaR),
    and annualized Sharpe Ratio for a series of returns.

    Args:
        returns (list or np.array): A series of historical daily returns.
        confidence_level (float): The confidence level for the metrics (default 0.95).
        risk_free_rate (float): Annual risk-free rate for Sharpe Ratio (default 0.04).

    Returns:
        dict: A dictionary containing:
            - var: Value at Risk at the specified confidence level.
            - cvar: Conditional Value at Risk (Expected Shortfall).
            - mean_return: Average daily return.
            - volatility: Standard deviation of returns.
            - confidence_level: The confidence level used.
            - sharpe_ratio: Annualized Sharpe Ratio (or None if unavailable).
    """
    if returns is None:
        return {
            "var": 0.0,
            "cvar": 0.0,
            "mean_return": 0.0,
            "volatility": 0.0,
            "confidence_level": float(confidence_level),
            "sharpe_ratio": None,
        }

    if not isinstance(returns, (list, np.ndarray)):
        # Try to convert if it's pandas series or similar
        returns = np.array(returns)

    if len(returns) == 0:
        return {
            "var": 0.0,
            "cvar": 0.0,
            "mean_return": 0.0,
            "volatility": 0.0,
            "confidence_level": float(confidence_level),
            "sharpe_ratio": None,
        }

    # Cast to float and remove NaNs / infinities
    returns = np.asarray(returns, dtype=float)
    returns = returns[np.isfinite(returns)]

    if len(returns) == 0:
        return {
            "var": 0.0,
            "cvar": 0.0,
            "mean_return": 0.0,
            "volatility": 0.0,
            "confidence_level": float(confidence_level),
            "sharpe_ratio": None,
        }

    # Calculate statistics
    mean = float(np.mean(returns))
    std_dev = float(np.std(returns))

    # Parametric VaR
    # VaR = mean - (Z * std_dev)
    # Usually VaR is expressed as a negative return threshold (e.g. -2%).
    alpha = 1 - confidence_level
    z_score = stats.norm.ppf(alpha)
    var = float(mean + z_score * std_dev)

    # Parametric CVaR (Expected Shortfall)
    # CVaR = mean - (std_dev * (pdf(z) / alpha))
    # This formula gives the expected return given it is below VaR.
    pdf_z = stats.norm.pdf(z_score)
    cvar = float(mean - (std_dev * (pdf_z / alpha)))

    sharpe_ratio = calculate_sharpe_ratio(returns, risk_free_rate=risk_free_rate)

    return {
        "var": var,
        "cvar": cvar,
        "mean_return": mean,
        "volatility": std_dev,
        "confidence_level": float(confidence_level),
        "sharpe_ratio": sharpe_ratio,
    }
