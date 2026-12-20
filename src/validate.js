const { fields } = require('./config');

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validate(body, partial) {
  const data = {};
  const errors = [];
  for (const [name, rule] of Object.entries(fields)) {
    if (!Object.hasOwn(body, name)) {
      if (rule.required && !partial) errors.push(`${name} is required`);
      continue;
    }
    const value = body[name];
    let problem;
    if (rule.type === 'string') {
      if (typeof value !== 'string' || (rule.required && value.trim() === '')) problem = 'must be a non-empty string';
      else if (rule.minLength && value.length < rule.minLength) problem = `must contain at least ${rule.minLength} characters`;
      else if (rule.maxLength && value.length > rule.maxLength) problem = `must contain at most ${rule.maxLength} characters`;
      else if (rule.contains && !value.includes(rule.contains)) problem = `must contain "${rule.contains}"`;
    } else if (rule.type === 'enum') {
      if (!rule.values.includes(value)) problem = `must be one of: ${rule.values.join(', ')}`;
    } else if (rule.type === 'integer') {
      if (!Number.isInteger(value)) problem = 'must be an integer';
      else if (rule.min !== undefined && value < rule.min) problem = `must be at least ${rule.min}`;
      else if (rule.max !== undefined && value > rule.max) problem = `must be at most ${rule.max}`;
      else if (rule.maxCurrentYear && value > new Date().getUTCFullYear()) problem = `must be at most ${new Date().getUTCFullYear()}`;
    } else if (rule.type === 'number') {
      if (typeof value !== 'number' || !Number.isFinite(value)) problem = 'must be a number';
      else if (rule.min !== undefined && value < rule.min) problem = `must be at least ${rule.min}`;
      else if (rule.exclusiveMin !== undefined && value <= rule.exclusiveMin) problem = `must be greater than ${rule.exclusiveMin}`;
      else if (rule.max !== undefined && value > rule.max) problem = `must be at most ${rule.max}`;
    } else if (rule.type === 'boolean') {
      if (typeof value !== 'boolean') problem = 'must be a boolean';
    } else if (rule.type === 'date') {
      if (!validDate(value)) problem = 'must be a valid date in YYYY-MM-DD format';
    }
    if (problem) errors.push(`${name} ${problem}`);
    else data[name] = value;
  }
  return { data, errors };
}

module.exports = { validate };
