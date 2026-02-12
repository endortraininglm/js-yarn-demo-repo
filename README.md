# js-yarn-demo-repo

A sample Node.js project using Yarn package manager, intentionally configured with known vulnerabilities for SCA (Software Composition Analysis) testing and demonstration purposes.

## ⚠️ Warning

This project intentionally includes vulnerable dependencies for testing and educational purposes. **DO NOT** use this code in production environments.

## Vulnerabilities Included

This project includes the following vulnerable dependencies with known critical and high severity issues:

- **minimist@0.0.8** - Vulnerable to prototype pollution (CVE-2020-7598, CVE-2021-44906)
- **lodash@4.17.11** - Multiple vulnerabilities including prototype pollution (CVE-2019-10744, CVE-2019-1010266, CVE-2020-8203)
- **qs@6.5.1** - Vulnerable to prototype pollution (CVE-2017-1000048)

All of these packages are used for string manipulation and parsing operations.

## Setup

1. Install Yarn if you haven't already:
   ```bash
   npm install -g yarn
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```

3. Run the application:
   ```bash
   yarn start
   ```

   Or with command-line arguments:
   ```bash
   yarn start --name=test --verbose
   ```

## Vulnerability Scanning

Run a security audit to see the vulnerabilities:

```bash
yarn audit
```

This will show detailed information about all known vulnerabilities in the dependencies.

## What This Demo Does

The application demonstrates various string manipulation operations using the vulnerable dependencies:

1. **Argument Parsing** - Uses `minimist` to parse command-line arguments
2. **String Operations** - Uses `lodash` for capitalize, uppercase, trim, and split operations
3. **Query String Parsing** - Uses `qs` to parse URL query strings
4. **Object Manipulation** - Uses `lodash` to merge objects

## Purpose

This project is designed to:
- Demonstrate SCA scanning capabilities
- Provide a test case for security tooling
- Show how vulnerable dependencies can be identified
- Serve as an educational resource for understanding dependency vulnerabilities

## License

MIT