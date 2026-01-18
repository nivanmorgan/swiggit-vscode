import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

interface SwiggitConfig {
  default?: {
    org: string;
    repo: string;
    branch: string;
    license: string;
    visibility: string;
  };
  ssh?: {
    options: string;
    key_path: string;
  };
  git?: {
    user_name: string;
    user_email: string;
  };
  organizations: {
    [key: string]: {
      name: string;
      description: string;
      git_user_name: string;
      git_user_email: string;
      ssh_key_path: string;
      github_username: string;
      github_token: string;
      expected_user: string;
    };
  };
  github?: {
    host: string;
    api_url: string;
  };
  project?: {
    name: string;
    description: string;
  };
  cli?: {
    auto_push: boolean;
    auto_set_upstream: boolean;
    verbose_output: boolean;
    colorized_output: boolean;
  };
}

let statusBarItem: vscode.StatusBarItem;
let outputChannel: vscode.OutputChannel;

export function activate(context: vscode.ExtensionContext) {
  console.log('Swiggit extension is now active!');

  // Create output channel
  outputChannel = vscode.window.createOutputChannel('Swiggit');
  
  // Create status bar item
  statusBarItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Left,
    100
  );
  statusBarItem.command = 'swiggit.showIdentity';
  context.subscriptions.push(statusBarItem);

  // Update status bar on activation
  updateStatusBar();

  // Register all commands
  context.subscriptions.push(
    vscode.commands.registerCommand('swiggit.init', initCommand),
    vscode.commands.registerCommand('swiggit.showIdentity', showIdentityCommand),
    vscode.commands.registerCommand('swiggit.editConfig', editConfigCommand),
    vscode.commands.registerCommand('swiggit.status', statusCommand),
    vscode.commands.registerCommand('swiggit.add', addCommand),
    vscode.commands.registerCommand('swiggit.commit', commitCommand),
    vscode.commands.registerCommand('swiggit.push', pushCommand),
    vscode.commands.registerCommand('swiggit.pull', pullCommand),
    vscode.commands.registerCommand('swiggit.createRepo', createRepoCommand),
    vscode.commands.registerCommand('swiggit.quickCommit', quickCommitCommand)
  );

  // Watch for config file changes
  const watcher = vscode.workspace.createFileSystemWatcher('**/.swiggit.json');
  watcher.onDidChange(() => updateStatusBar());
  watcher.onDidCreate(() => updateStatusBar());
  watcher.onDidDelete(() => updateStatusBar());
  context.subscriptions.push(watcher);
}

export function deactivate() {
  if (statusBarItem) {
    statusBarItem.dispose();
  }
  if (outputChannel) {
    outputChannel.dispose();
  }
}

// Helper functions
function getWorkspaceRoot(): string | undefined {
  const folders = vscode.workspace.workspaceFolders;
  return folders && folders.length > 0 ? folders[0].uri.fsPath : undefined;
}

function getConfigPath(): string | undefined {
  const root = getWorkspaceRoot();
  if (!root) return undefined;
  return path.join(root, '.swiggit.json');
}

function readConfig(): SwiggitConfig | null {
  const configPath = getConfigPath();
  if (!configPath || !fs.existsSync(configPath)) {
    return null;
  }

  try {
    const content = fs.readFileSync(configPath, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    vscode.window.showErrorMessage(`Failed to read Swiggit config: ${error}`);
    return null;
  }
}

function writeConfig(config: SwiggitConfig): boolean {
  const configPath = getConfigPath();
  if (!configPath) {
    vscode.window.showErrorMessage('No workspace folder open');
    return false;
  }

  try {
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    return true;
  } catch (error) {
    vscode.window.showErrorMessage(`Failed to write Swiggit config: ${error}`);
    return false;
  }
}

async function runSwiggitCommand(command: string, args: string[] = []): Promise<string> {
  const root = getWorkspaceRoot();
  if (!root) {
    throw new Error('No workspace folder open');
  }

  const fullCommand = `swiggit ${command} ${args.join(' ')}`;
  outputChannel.appendLine(`$ ${fullCommand}`);
  
  try {
    const { stdout, stderr } = await execAsync(fullCommand, { cwd: root });
    const output = stdout + stderr;
    outputChannel.appendLine(output);
    return output;
  } catch (error: any) {
    const errorMsg = error.stdout || error.stderr || error.message;
    outputChannel.appendLine(`Error: ${errorMsg}`);
    throw new Error(errorMsg);
  }
}

function updateStatusBar() {
  const config = readConfig();
  
  if (config && config.organizations && config.organizations.personal) {
    const org = config.organizations.personal;
    statusBarItem.text = `$(person) ${org.github_username}`;
    statusBarItem.tooltip = `Swiggit Identity\n${org.git_user_name} <${org.git_user_email}>`;
    statusBarItem.show();
  } else {
    statusBarItem.text = '$(person) Swiggit';
    statusBarItem.tooltip = 'Click to initialize Swiggit';
    statusBarItem.show();
  }
}

// Command implementations
async function initCommand() {
  const root = getWorkspaceRoot();
  if (!root) {
    vscode.window.showErrorMessage('No workspace folder open');
    return;
  }

  const configPath = path.join(root, '.swiggit.json');
  
  if (fs.existsSync(configPath)) {
    const overwrite = await vscode.window.showWarningMessage(
      '.swiggit.json already exists. Overwrite?',
      'Yes',
      'No'
    );
    if (overwrite !== 'Yes') {
      return;
    }
  }

  const defaultConfig: SwiggitConfig = {
    default: {
      org: 'personal',
      repo: 'my-project',
      branch: 'main',
      license: 'MIT',
      visibility: 'private'
    },
    ssh: {
      options: '-o IdentitiesOnly=yes -o StrictHostKeyChecking=no',
      key_path: './.ssh/id_rsa'
    },
    git: {
      user_name: 'your-name',
      user_email: 'your-email@domain.com'
    },
    organizations: {
      personal: {
        name: 'personal',
        description: 'Personal GitHub Account',
        git_user_name: 'your-name',
        git_user_email: 'your-email@domain.com',
        ssh_key_path: './.ssh/id_rsa',
        github_username: 'your-github-username',
        github_token: 'REPLACE_WITH_YOUR_PERSONAL_ACCESS_TOKEN',
        expected_user: 'your-github-username'
      }
    },
    github: {
      host: 'github.com',
      api_url: 'https://api.github.com'
    },
    project: {
      name: 'My Project',
      description: 'Project description'
    },
    cli: {
      auto_push: true,
      auto_set_upstream: true,
      verbose_output: false,
      colorized_output: true
    }
  };

  if (writeConfig(defaultConfig)) {
    vscode.window.showInformationMessage('✅ Swiggit config created! Click "Edit Config" to configure.');
    updateStatusBar();
    
    // Open the config file
    const doc = await vscode.workspace.openTextDocument(configPath);
    await vscode.window.showTextDocument(doc);
  }
}

async function showIdentityCommand() {
  const config = readConfig();
  
  if (!config) {
    const action = await vscode.window.showErrorMessage(
      'No Swiggit config found',
      'Initialize Now'
    );
    if (action === 'Initialize Now') {
      await initCommand();
    }
    return;
  }

  const org = config.organizations.personal;
  const message = `🍀 Current Identity\n\n` +
    `👤 Git User: ${org.git_user_name} <${org.git_user_email}>\n` +
    `🔑 SSH Key: ${org.ssh_key_path}\n` +
    `🐙 GitHub: ${org.github_username}`;

  vscode.window.showInformationMessage(message);
  outputChannel.show();
  outputChannel.appendLine(message);
}

async function editConfigCommand() {
  const configPath = getConfigPath();
  
  if (!configPath || !fs.existsSync(configPath)) {
    const action = await vscode.window.showErrorMessage(
      'No Swiggit config found',
      'Initialize Now'
    );
    if (action === 'Initialize Now') {
      await initCommand();
    }
    return;
  }

  const doc = await vscode.workspace.openTextDocument(configPath);
  await vscode.window.showTextDocument(doc);
}

async function statusCommand() {
  outputChannel.show();
  try {
    await runSwiggitCommand('status');
  } catch (error: any) {
    vscode.window.showErrorMessage(`Git status failed: ${error.message}`);
  }
}

async function addCommand() {
  outputChannel.show();
  try {
    await runSwiggitCommand('add');
    vscode.window.showInformationMessage('✅ Changes staged');
  } catch (error: any) {
    vscode.window.showErrorMessage(`Git add failed: ${error.message}`);
  }
}

async function commitCommand() {
  const message = await vscode.window.showInputBox({
    prompt: 'Enter commit message',
    placeHolder: 'feat: add new feature'
  });

  if (!message) {
    return;
  }

  outputChannel.show();
  try {
    await runSwiggitCommand('commit', [message]);
    vscode.window.showInformationMessage(`✅ Committed: ${message}`);
  } catch (error: any) {
    vscode.window.showErrorMessage(`Commit failed: ${error.message}`);
  }
}

async function pushCommand() {
  const config = vscode.workspace.getConfiguration('swiggit');
  const confirmPush = config.get<boolean>('confirmPush', true);

  if (confirmPush) {
    const confirm = await vscode.window.showWarningMessage(
      'Push commits to remote?',
      'Yes',
      'No'
    );
    if (confirm !== 'Yes') {
      return;
    }
  }

  outputChannel.show();
  try {
    await runSwiggitCommand('push');
    vscode.window.showInformationMessage('✅ Pushed to remote');
  } catch (error: any) {
    vscode.window.showErrorMessage(`Push failed: ${error.message}`);
  }
}

async function pullCommand() {
  outputChannel.show();
  try {
    await runSwiggitCommand('pull');
    vscode.window.showInformationMessage('✅ Pulled from remote');
  } catch (error: any) {
    vscode.window.showErrorMessage(`Pull failed: ${error.message}`);
  }
}

async function createRepoCommand() {
  const repoName = await vscode.window.showInputBox({
    prompt: 'Repository name',
    placeHolder: 'my-awesome-project'
  });

  if (!repoName) {
    return;
  }

  const description = await vscode.window.showInputBox({
    prompt: 'Description (optional)',
    placeHolder: 'A cool project'
  });

  const visibility = await vscode.window.showQuickPick(['Private', 'Public'], {
    placeHolder: 'Repository visibility'
  });

  if (!visibility) {
    return;
  }

  outputChannel.show();
  outputChannel.appendLine(`Creating repository: ${repoName}...`);

  try {
    // This would need actual implementation using GitHub API
    // For now, show that the feature is available
    vscode.window.showInformationMessage(
      `Use CLI: swiggit create\nOr manually create at github.com/new`
    );
  } catch (error: any) {
    vscode.window.showErrorMessage(`Create repo failed: ${error.message}`);
  }
}

async function quickCommitCommand() {
  const message = await vscode.window.showInputBox({
    prompt: 'Quick commit message',
    placeHolder: 'Quick update'
  });

  if (!message) {
    return;
  }

  outputChannel.show();
  
  try {
    // Stage all
    await runSwiggitCommand('add');
    
    // Commit
    await runSwiggitCommand('commit', [message]);
    
    // Push
    const config = vscode.workspace.getConfiguration('swiggit');
    const confirmPush = config.get<boolean>('confirmPush', true);
    
    if (!confirmPush) {
      await runSwiggitCommand('push');
      vscode.window.showInformationMessage('🚀 Quick commit & push complete!');
    } else {
      const confirm = await vscode.window.showInformationMessage(
        'Commit successful. Push now?',
        'Yes',
        'No'
      );
      if (confirm === 'Yes') {
        await runSwiggitCommand('push');
        vscode.window.showInformationMessage('🚀 Quick commit & push complete!');
      }
    }
  } catch (error: any) {
    vscode.window.showErrorMessage(`Quick commit failed: ${error.message}`);
  }
}
